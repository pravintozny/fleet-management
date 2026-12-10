# fleet-management
## Fleet control system

`fleet_control` provides a vehicle registry, a command state machine
(dispatch, recall, lock, unlock, maintenance, release) and a command log.

```python
from fleet_control import FleetController
fc = FleetController()
fc.register("v1", "Van 1")
fc.dispatch("v1", "Depot B")
fc.recall_all()
```

Run tests: `python -m unittest discover tests`
