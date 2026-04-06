#!/bin/bash

# This script is used to run API tests for the OctodayMenu UniApp project.

# Navigate to the project directory
cd "$(dirname "$0")/src"

# Run the API tests using Node.js
node common/api/index.js

# Check if the tests were successful
if [ $? -eq 0 ]; then
  echo "API tests passed successfully."
else
  echo "API tests failed."
  exit 1
fi