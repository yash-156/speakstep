
# SpeakStep

### Understand hesitation. Build speaking confidence.

SpeakStep is a simple, data-driven dashboard created to understand public-speaking hesitation among college students.

It analyses survey responses and presents insights about students' confidence, reasons for hesitation and preferred practice environments.

## Problem

Some students want to improve their public-speaking skills but hesitate to take the first step because of shyness, fear of judgement and lack of confidence.

A discussion with a student named Rahul helped me understand that wanting to improve and actually taking action can be two different things.

## Research

- 21 student survey responses collected through Google Forms.
- Discussion with one student about his speaking-confidence challenges.
- Fieldwork photographs included in the `photos` folder.

## Key Findings

| Finding | Result |
|---|---:|
| Total survey responses | 21 |
| Students reporting hesitation always or sometimes | 20 (95%) |
| Average self-reported confidence | 3.05/5 |
| Shyness reported as a barrier | 14 |
| Fear of judgement | 13 |
| Fear | 10 |

Note: Students could select multiple hesitation reasons.

## Features

- Reads actual survey data from `data.csv`.
- Calculates total responses.
- Calculates hesitation frequency.
- Displays average confidence.
- Shows common reasons behind hesitation.
- Displays preferred practice environments.
- Shows confidence distribution.
- Displays student opinions about gradual practice.

## Technology Used

- HTML
- CSS
- JavaScript
- CSV

No external API or database is required.

## Project Structure

```text
speakstep/
├── data.csv
├── index.html
├── styles.css
├── app.js
├── research.md
├── fieldwork.md
├── README.md
├── photos/
└── ai-chats/
```

## How to Run

1. Clone this repository:

   `git clone https://github.com/yash-156/speakstep.git`

2. Open the project folder:

   `cd speakstep`

3. Start a local server:

   `python -m http.server 8000`

4. Open this address in your browser:

   `http://localhost:8000`

## Limitations

- The survey contains only 21 responses.
- Data is self-reported.
- Survey findings do not establish causation.
- The practice pathway is a suggested approach, not a scientifically measured improvement.
- The current version does not track individual speaking progress.

## Future Improvements

- Add a way to record voluntary speaking-practice sessions.
- Track confidence over time using repeated self-assessments.
- Add more student responses.
- Introduce a structured practice schedule.

## Evidence

Fieldwork notes and photographs are available in the repository.

## Demo Video

[Watch SpeakStep Demo](https://drive.google.com/file/d/1-bhGZYEFRhvM1uRCffbahHHTlxRgm_Bk/view?usp=sharing)
## Author

Created as a one-day problem-solving project.
