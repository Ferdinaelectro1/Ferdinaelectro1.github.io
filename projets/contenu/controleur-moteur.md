## Project Overview

This controller drives **stepper motors** with high precision while providing a simple user interface and remote control through **Bluetooth**.

It was designed for fine-positioning applications, such as a small CNC machine or a motorized test bench.

## Main Features

- Precise speed and position control
- Bluetooth command interface for a smartphone
- Smooth acceleration and deceleration ramps
- Protection against motor-driver overheating

## Components Used

- **STM32** microcontroller
- **A4988 / DRV8825** motor driver
- **HC-05** Bluetooth module
- NEMA 17 stepper motor

## How It Works

The microcontroller generates pulses whose frequency determines the motor's rotation speed. Acceleration ramps prevent abrupt starts.

1. The user sends a command from a phone
2. The STM32 calculates the trajectory and acceleration ramp
3. The driver energizes the motor coils

## Result

The controller achieves very fine positioning resolution and operates quietly thanks to micro-stepping. Bluetooth control makes it convenient to use.
