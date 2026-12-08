# NYC Flight Model Evaluation

## Project Purpose

This project compares two prediction rules to help airline staff decide when to notify passengers about potential late arrivals.

## Dataset

NYC flight data from 2025–2026, including 575,084 evaluated flights from JFK, EWR and LGA.

## Analytical Models

- Model A: Flags flights with departure delays of at least 10 minutes.
- Model B: Flags flights with departure delays of at least 25 minutes.
- Late arrival: Arriving 15 minutes or more after the scheduled arrival time.

## Results

| Metric | Model A | Model B |
|---|---:|---:|
| Precision | 73.58% | 91.11% |
| Recall | 74.94% | 63.89% |
| F1 Score | 74.25% | 75.11% |

Model B provides more reliable alerts, while Model A catches more actual late arrivals.

## Dashboards

- Main Model Evaluation Dashboard
- Vega-Lite
- React
- Plotly

All dashboards use the same semantic model and support filtering by airline, airport and flight distance.

## Recommendation

Use Model B when alert reliability is the priority and Model A when identifying more potential late arrivals is the priority.

## Live Dashboard

https://christophernava23-cpu.github.io/Malloy_assignment_6/

## Technologies Used

Malloy, DuckDB, React, Vega-Lite, Plotly, GitHub CLI and GitHub Pages.