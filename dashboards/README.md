# NYC Flight Dashboard

## Dataset

I used my NYC flight dataset from Assignment 4. The dataset contains 598,121 flight records from 2025 and 2026. Each row represents one flight.

Data source:
https://github.com/christophernava23-cpu/Malloy_assignment_4

## Data Storage

I chose Option B because my Parquet dataset was already stored on GitHub. This allowed the dashboard to access the data online without storing another copy in my project folder.

## Dashboard Filters

- Airline: Allows users to select a specific airline.
- Airport: Allows users to select one or multiple airports.
- Distance: Allows users to filter flights by distance in miles.

## Dashboard Purpose

The dashboard helps understand flight volume, average departure delays, late arrivals, and popular flight routes.

## Working with AI

I used ChatGPT to help build my dashboard. One mistake ChatGPT made was forgetting to add commas between the filters in the Malloy code. When I ran malloyyo lint, it identified the error. I corrected the code by adding the missing commas and ran lint again to make sure it worked. This helped me understand that AI can make mistakes and that it is important to test and review the code instead of assuming it is correct. I also installed Claude Code but could not complete the authentication process, so I used ChatGPT to help me complete the project. It took a lot of time that did help but man a lot of fighting.

## Data Limitation

The 2026 data only covers January through August. The yearly flight totals should not be interpreted as a full-year comparison.