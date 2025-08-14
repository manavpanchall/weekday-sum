# Day Summary Calculator

This project provides a solution for processing date-based input data and generating day-based summaries.

## Installation

1. Clone the repository
2. Run `npm install` to install dependencies

## Usage

```javascript
const solution = require('./src/solution');

const input = {
    '2020-01-01': 4,
    '2020-01-02': 4,
    // ... more dates
};

const output = solution(input);
console.log(output);