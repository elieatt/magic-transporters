# Magic Transporters API

## Overview

Magic Transporters is a REST API designed for managing Magic Movers and Magic Items. It is built using TypeScript, Express, and MongoDB with Mongoose.


## Key Features

- **Magic Items Creation**: Enables the creation of magic items.
- **Magic Movers Management**: Enable the creation and updating of magic movers, allowing them to interact with magic items.
- **State Tracking**: Tracks and updates the states of magic movers, logging every change in a mover's quest status.
- **Flexible Listing**: Provides the ability to list magic movers with some filter options.

## What is included

- **Swagger**: Generates live API documentation.
- **Docker**: Ensures easy build and run processes.
- **Class-validator and Class-transformer**: Validates incoming requests and serialize outgoing responses.
- **Tsyringe**: Handles dependency injection.

## What is missing

- Unit tests , end-to-end tests

## Getting Started

**Prerequisites**: Docker

1. Clone the repository:
   - HTTPS: `git clone https://gitlab.com/elie111/magic-transporters.git`
   - SSH: `git clone git@gitlab.com:elie111/magic-transporters.git`
2. Open terminal and run the following commands:
   - `docker-compose build`
   - `docker-compose up -d`

You can now interact with the Swagger docs at `http://localhost:8080/api-docs`.

To shut down the application, run `docker-compose down`.

## Database Access

To access the log entries collection, connect to MongoDB on port 7017 using the following credentials:

- User: root
- Password: 123456
- AuthSource: admin

## Mongo Collections Schema
### MagicMover
- `weightLimit`: Number, required
- `questState`: String, required, enum: ['Resting', 'Active', 'Questing'], default: 'Resting'
- `createdAt`: Date, auto-managed
- `updatedAt`: Date, auto-managed

### MagicItem
- `name`: String, required
- `weight`: Number, required
- `moverId`: ObjectId, ref: 'MagicMover', nullable
- `createdAt`: Date, auto-managed
- `updatedAt`: Date, auto-managed

### LogEntry
- `magicMover`: ObjectId, ref: 'MagicMover', required
- `state`: String, required
- `timestamp`: Date, default: current time

