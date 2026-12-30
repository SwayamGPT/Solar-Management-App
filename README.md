# Solar Energy Management App

A dashboard for a solar energy system: live energy use, environmental impact, maintenance, microgrid status and emergency alerts. It runs on sample data by default, and a version for a Raspberry Pi with sensors is included.

Built with React, Vite, Bootstrap and Recharts, with a small Express API.

## Pages

| Page | What it shows |
|---|---|
| Dashboard | Everything together |
| Energy Tracker | Energy readings over time |
| Impact Visualizer | Environmental impact, estimated as 10% of each energy reading |
| Maintenance | A warning when average energy falls below 20 |
| Microgrid Control | Overload above an average of 80, underused below 20 |
| Emergency Alerts | An alert when a reading goes above 95 |

## Run it

Needs Node.js 22.13 or newer. Start the API first, on http://localhost:5000:

```bash
cd backend
npm install
npm start
```

Then the app, on http://localhost:3000, from the main folder in a second terminal:

```bash
npm install
npm start
```

A new reading appears every 5 seconds. The sample readings are in `backend/data/energy_data.json`.

| Command | What it does |
|---|---|
| `npm test` | Runs the tests once |
| `npm run build` | Production build in `build/` |
| `npm run preview` | Serves that build locally |

## Other versions

These files in the main folder are alternatives to `src/App.jsx`. To use one of the first two, replace the contents of `src/App.jsx` with it.

| File | What it is |
|---|---|
| `StaticDataApp.js` | Needs no API. Copy `backend/data/energy_data.json` to `public/data/` |
| `IoTApp.js` | Live data over MQTT, from `ws://raspberrypi.local:9001` |
| `RashberryPiApp.js` | The Raspberry Pi publisher. It is Python code, despite the `.js` name |

## Use a Raspberry Pi

1. On the Pi, install an MQTT broker such as Mosquitto. Enable normal MQTT on port 1883 and WebSockets on port 9001.
2. Copy `RashberryPiApp.js` to the Pi as `publisher.py`, and change `broker_address` to `"localhost"`.
3. Run `pip install "paho-mqtt<2"`, then `python publisher.py`.
4. In the main folder, run `npm install mqtt`, then run the app with `IoTApp.js`.

The publisher sends random values to the `solar/...` topics. Replace them with your own sensor readings.

## License

Copyright (c) Swayam Gupta. Source-available and free to use for any purpose. You may change your own copy and send pull requests, but you may not copy the code into another project or use it to build a clone. See [LICENSE](LICENSE) for the full terms.
