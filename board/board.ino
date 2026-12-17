
const int trigPin = 2;
const int echoPin = 3;

void setup() {
  Serial.begin(115200);

  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);

  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long duration = pulseIn(echoPin, HIGH, 30000);

  float distance = 0;

  if (duration > 0) {
    distance = duration * 0.0343 / 2.0;
  }

  if (distance > 0 && distance <= 400) {
    Serial.print("cm ");
    Serial.println(distance, 1);
  } else {
    Serial.println("cm 0");
  }

  delay(100);
}
