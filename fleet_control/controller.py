from __future__ import annotations

from typing import Dict, List, Optional

from .models import Command, CommandStatus, CommandType, Vehicle, VehicleStatus

S, C = VehicleStatus, CommandType

# command -> (allowed current statuses, resulting status)
_TRANSITIONS = {
    C.DISPATCH: ({S.IDLE, S.RECALLED}, S.DISPATCHED),
    C.RECALL: ({S.DISPATCHED}, S.RECALLED),
    C.LOCK: ({S.IDLE, S.RECALLED}, S.LOCKED),
    C.UNLOCK: ({S.LOCKED}, S.IDLE),
    C.MAINTENANCE: ({S.IDLE, S.RECALLED, S.LOCKED}, S.MAINTENANCE),
    C.RELEASE: ({S.MAINTENANCE}, S.IDLE),
}


class FleetControlError(Exception):
    """Raised for unknown vehicles or invalid commands."""


class FleetController:
    """In-memory controller enforcing a vehicle state machine and keeping a command log."""

    def __init__(self) -> None:
        self._vehicles: Dict[str, Vehicle] = {}
        self._log: List[Command] = []

    def register(self, vehicle_id: str, name: str = "") -> Vehicle:
        if vehicle_id in self._vehicles:
            raise FleetControlError(f"vehicle {vehicle_id} already registered")
        v = Vehicle(vehicle_id=vehicle_id, name=name)
        self._vehicles[vehicle_id] = v
        return v

    def get(self, vehicle_id: str) -> Vehicle:
        try:
            return self._vehicles[vehicle_id]
        except KeyError:
            raise FleetControlError(f"unknown vehicle {vehicle_id}") from None

    def list(self, status: Optional[VehicleStatus] = None) -> List[Vehicle]:
        return [v for v in self._vehicles.values() if status is None or v.status == status]

    def update_location(self, vehicle_id: str, lat: float, lon: float) -> Vehicle:
        if not (-90 <= lat <= 90 and -180 <= lon <= 180):
            raise FleetControlError("invalid coordinates")
        v = self.get(vehicle_id)
        v.location = (lat, lon)
        return v

    def issue(self, vehicle_id: str, command: CommandType, destination: Optional[str] = None) -> Command:
        v = self.get(vehicle_id)
        allowed, target = _TRANSITIONS[command]
        if command == C.DISPATCH and not destination:
            return self._record(v, command, CommandStatus.REJECTED, "destination required")
        if v.status not in allowed:
            return self._record(v, command, CommandStatus.REJECTED,
                                f"cannot {command.value} while {v.status.value}")
        v.status = target
        v.destination = destination if command == C.DISPATCH else None
        from .models import _now
        v.updated_at = _now()
        return self._record(v, command, CommandStatus.ACCEPTED, "")

    def dispatch(self, vehicle_id: str, destination: str) -> Command:
        return self.issue(vehicle_id, C.DISPATCH, destination)

    def recall(self, vehicle_id: str) -> Command:
        return self.issue(vehicle_id, C.RECALL)

    def recall_all(self) -> List[Command]:
        return [self.recall(v.vehicle_id) for v in self.list(S.DISPATCHED)]

    def history(self, vehicle_id: Optional[str] = None) -> List[Command]:
        return [c for c in self._log if vehicle_id is None or c.vehicle_id == vehicle_id]

    def _record(self, v: Vehicle, t: CommandType, st: CommandStatus, detail: str) -> Command:
        cmd = Command(vehicle_id=v.vehicle_id, type=t, status=st, detail=detail)
        self._log.append(cmd)
        return cmd
