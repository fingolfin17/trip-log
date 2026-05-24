# Trip Log Project Notes

## Current Purpose

Private web app for recording personal train and flight journeys.

## Current Features

- Add, edit, and delete trips
- Support train and flight records
- Filter by transport type and year
- Show top-level stats:
  - total trips
  - train trips
  - flight trips
  - total distance
  - cumulative duration
- Sort trips newest first
- Export all data to CSV
- Separate views:
  - trip list
  - route map
  - heat map
  - travel analytics
- Route map:
  - train routes as straight lines
  - flight routes as curved lines
  - repeated flight routes are slightly offset
  - special handling exists for Shanghai <-> Los Angeles
- Heat map:
  - combines origin and destination frequency
  - larger / redder markers indicate higher frequency
- Analytics view:
  - airlines
  - aircraft types
  - merged cities
  - airports
  - train stations when filtering train trips
- Flight-only fields:
  - airline
  - aircraft type
- Manufacturer watermark logos based on aircraft type:
  - Airbus
  - Boeing
  - Embraer
  - Bombardier
  - COMAC

## Important UI Decisions

- Keep the app lightweight and personal rather than enterprise-like
- Route map and heat map are separate views
- Flight list display removes the suffixes:
  - `国际机场`
  - `机场`
- Individual trip cards show:
  - calendar-style date block on the left
  - transport distinction via train icon or manufacturer logo watermark
- Seat field is retained but treated as secondary

## Map Notes

- Uses AMap / Gaode map
- Security config is stored in `config.js`
- Some destinations use manual coordinate overrides because automatic geocoding can be wrong
- Existing overrides include several international airports and Chinese railway stations

## Known Fragile Areas

- International geocoding still depends partly on manual overrides
- Shanghai <-> Los Angeles route is a special-case implementation
- Map rendering logic has become the most complex part of the app
- City analytics should only show canonical city names; airport and station variants are normalized before counting

## Suggested Next Steps

1. Refactor map-related code into clearer helper sections or separate files
2. Add a normalized location model for airports / cities
3. Add richer analytics:
   - yearly totals
   - most frequent route
   - longest trip
   - most used airline
4. Improve visual consistency further
5. Consider moving from a single-file static app to a small module-based project if features keep growing

## Key Files

- `index.html`
- `styles.css`
- `script.js`
- `config.js`
- `README.md`
- `assets/`
