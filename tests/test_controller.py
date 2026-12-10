import unittest

from fleet_control import (CommandStatus, CommandType, FleetControlError,
                           FleetController, VehicleStatus)


class ControllerTests(unittest.TestCase):
    def setUp(self):
        self.fc = FleetController()
        self.fc.register("v1", "Van 1")

    def test_dispatch_and_recall(self):
        self.assertEqual(self.fc.dispatch("v1", "Depot B").status, CommandStatus.ACCEPTED)
        self.assertEqual(self.fc.get("v1").status, VehicleStatus.DISPATCHED)
        self.assertEqual(self.fc.recall("v1").status, CommandStatus.ACCEPTED)
        self.assertIsNone(self.fc.get("v1").destination)

    def test_invalid_transition_rejected(self):
        c = self.fc.recall("v1")
        self.assertEqual(c.status, CommandStatus.REJECTED)
        self.assertEqual(self.fc.get("v1").status, VehicleStatus.IDLE)

    def test_dispatch_requires_destination(self):
        self.assertEqual(self.fc.dispatch("v1", "").status, CommandStatus.REJECTED)

    def test_lock_maintenance_cycle(self):
        self.fc.issue("v1", CommandType.LOCK)
        self.assertEqual(self.fc.dispatch("v1", "X").status, CommandStatus.REJECTED)
        self.fc.issue("v1", CommandType.UNLOCK)
        self.fc.issue("v1", CommandType.MAINTENANCE)
        self.fc.issue("v1", CommandType.RELEASE)
        self.assertEqual(self.fc.get("v1").status, VehicleStatus.IDLE)

    def test_recall_all_and_history(self):
        self.fc.register("v2")
        self.fc.dispatch("v1", "A"); self.fc.dispatch("v2", "B")
        self.assertEqual(len(self.fc.recall_all()), 2)
        self.assertEqual(len(self.fc.history("v1")), 2)

    def test_errors(self):
        with self.assertRaises(FleetControlError):
            self.fc.get("nope")
        with self.assertRaises(FleetControlError):
            self.fc.register("v1")
        with self.assertRaises(FleetControlError):
            self.fc.update_location("v1", 100, 0)


if __name__ == "__main__":
    unittest.main()
