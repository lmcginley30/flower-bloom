# The Growing Light

An Arduino Nano and HC-SR04 ultrasonic sensor control a flower in the Commons:

- Nobody nearby: the flower sleeps.
- Someone approaches: it glows and blooms.
- Someone walks away: it fades and closes.

## Wiring

| HC-SR04 | Arduino Nano |
| --- | --- |
| VCC | 5V |
| GND | GND |
| TRIG | D2 |
| ECHO | D3 |

## Upload and check the sensor

1. Open `board/board.ino` in Arduino IDE and connect the Nano over USB.
2. Select **Tools → Board → Arduino Nano** and the Arduino's port under **Tools → Port**.
3. Upload the sketch.
4. Open **Tools → Serial Monitor** and set the baud rate to **115200**.
5. Move your hand in front of the sensor. Readings should appear as `cm 35.2`; out-of-range or missing readings are sent as `cm 0`.

The sketch sends a reading every 100 ms. After confirming the sensor works, connect its distance value to the flower behavior in the Commons. See [`PROMPTS.md`](PROMPTS.md) for the prompts used while developing the project.
