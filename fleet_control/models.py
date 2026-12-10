from __future__ import annotations

import itertools
from dataclasses import dataclass, field
from datetime import datetime, timezone
from enum import Enum
from typing import Optional


def _now() -> datetime:
    return datetime.now(timezone.utc)


class VehicleStatus(str, Enum):
    IDLE = "idle"
    DISPATCHED = "dispatched"
    RECALLED = "recalled"
    MAINTENANCE = "maintenance"
    LOCKED = "locked"


class CommandType(str, Enum):
    DISPATCH = "dispatch"
    RECALL = "recall"
    LOCK = "lock"
    UNLOCK = "unlock"
    MAINTENANCE = "maintenance"
    RELEASE = "release"


class CommandStatus(str, Enum):
    ACCEPTED = "accepted"
    REJECTED = "rejected"


@dataclass
class Vehicle:
    vehicle_id: str
    name: str = ""
    status: VehicleStatus = VehicleStatus.IDLE
    destination: Optional[str] = None
    location: Optional[tuple] = None  # (lat, lon)
    updated_at: datetime = field(default_factory=_now)


_ids = itertools.count(1)


@dataclass
class Command:
    vehicle_id: str
    type: CommandType
    status: CommandStatus
    detail: str = ""
    command_id: int = field(default_factory=lambda: next(_ids))
    issued_at: datetime = field(default_factory=_now)
