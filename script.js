const standard = 440;
const ratio = Math.pow(2, 1/12);

const pitchClasses = ["A", "A#", "B", "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#"];

let octave = 4;
let current = standard;

let notes = [{
  note: "A",
  octave: octave,
  hertz: standard
}];

for (let i = 1; i < pitchClasses.length; i++) {
  let pitchClass = pitchClasses[i];
  if (pitchClass === "C") {
    octave++;
  }
  current *= ratio;
  notes.push({
    note: pitchClass,
    octave: octave,
    hertz: current
  });
}

let nextOctave = notes.map(n => {
  note: n.note,
    



