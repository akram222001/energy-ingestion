# ⚡ High-Scale Energy Ingestion Engine

Backend Assignment – NestJS + PostgreSQL  
Target Role: Backend Developer (Node.js/NestJS)

---

## 📌 Executive Summary

This service is designed to ingest high-frequency telemetry data from:

- ⚡ Smart Meters (Grid Side – AC Energy)
- 🚗 EV Vehicles (Battery Side – DC Energy)

Each device sends heartbeat data every 60 seconds.  
The system handles write-heavy ingestion (~14.4M+ records/day) and provides efficient analytical insights for fleet operators.

---

## 🏗️ Architecture Overview

The system is designed using a **Hot + Cold storage pattern**.

### 🔥 Operational Store (Hot Data)
Used for fast dashboard queries.

Tables:
- `vehicle_live_status`
- `meter_live_status`

Strategy:
- UPSERT (atomic update)
- Avoid scanning historical data

---

### ❄️ Historical Store (Cold Data)
Append-only audit trail for analytics.

Tables:
- `vehicle_telemetry_history`
- `meter_telemetry_history`

Strategy:
- INSERT only
- Partitioned by timestamp
- Indexed by (device_id, timestamp)

---

## 📊 Power Efficiency Logic

In real-world charging:

AC Consumed > DC Delivered

Efficiency = `DC Delivered / AC Consumed`

If efficiency drops below expected threshold (e.g., < 85%), it may indicate:

- Conversion loss
- Hardware fault
- Energy leakage

---

## 🚀 Features Implemented

### 1️⃣ Polymorphic Ingestion

Single endpoint handles two telemetry streams:

POST `/ingestion`

#### Meter Stream
```json
{
  "meterId": "M1001",
  "kwhConsumedAc": 14,
  "voltage": 230,
  "timestamp": "2026-02-10T10:00:00"
}
