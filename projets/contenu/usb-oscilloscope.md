## USB Oscilloscope

A PC-based USB oscilloscope for data acquisition and waveform visualization, built with a Qt/QML interface and a Raspberry Pi Pico 2.

## Motivation

I have been doing electronics since I was a child, and owning my own oscilloscope was a long-time dream. I could not afford one: even the cheapest models I found online, on sites like Alibaba, were above my budget. So I decided to build one myself.

The idea came from YouTube videos about PC-based USB oscilloscopes such as the Hantek models, which send the signal to a computer and use it as the display.

## Development Timeline

- **May 2025:** first version using Qt Widgets with QCustomPlot, and an Arduino Nano for data acquisition. The interface worked but looked like a generic application, not an instrument.
- **Switch to QML:** rebuilt the interface with QML to get a cleaner, instrument-style look.
- **C++ signal simulator:** since I had no signal generator, I wrote a simulator that produces sine, AM, FM and other waveforms, and used it to emulate the USB data stream. This allowed me to develop the software without the hardware, even away from home.
- **Hardware upgrade:** moved from the Arduino Nano to a Raspberry Pi Pico 2.
- **October 2026:** started designing the electronic circuit itself.

## Current Status

The prototype already measures basic low-frequency signals. The full PCB has not been manufactured yet. Based on the new schematic, the estimated bandwidth is up to 200 kHz. This is a prediction from the design, not a measured result yet.

## Acquisition Chain

[À FOURNIR : Diagram of the acquisition chain]

## Hardware

- Microcontroller: Raspberry Pi Pico 2
- ADC: [À REMPLIR]
- Analog input stage: [À REMPLIR]
- Input voltage range: [À REMPLIR]

## Software

- Qt/QML graphical interface (C++ backend)
- USB communication: [À REMPLIR : mode and data rate]
- Signal display
- Built-in C++ signal simulator (sine, AM, FM and other waveforms)
- Triggering: [À REMPLIR]

## Results

| Parameter | Result |
|---|---|
| Sampling frequency | [À REMPLIR] |
| Bandwidth | Estimated up to 200 kHz (design prediction, not yet measured) |
| Resolution | [À REMPLIR] |
| Noise | [À REMPLIR] |
| Measurement error | [À REMPLIR] |

## Demonstration

[À FOURNIR : Screenshots, photographs, and demonstration video]

## Limitations and Future Work

- Manufacture the complete PCB.
- Measure the real bandwidth and compare it with the 200 kHz estimate.
- [À REMPLIR : other limitations and planned improvements]

## Source Code and Report

- GitHub: [À VENIR]
- Technical report PDF: [À VENIR]