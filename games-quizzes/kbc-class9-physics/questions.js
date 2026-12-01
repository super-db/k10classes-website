// KBC: Kyu Bane Crorepati — Featuring Class 9 Physics
// 60 Quick-Solve Questions (20 per Chapter) from NCERT Class 9 Science (Exploration)

window.KBC_SECTORS = [
  {
    id: "motion",
    name: "Describing Motion Around Us",
    chapter: "Chapter 4",
    icon: "🚀",
    description: "Distance, displacement, speed, velocity, acceleration, graphs & circular motion."
  },
  {
    id: "forces",
    name: "How Forces Affect Motion",
    chapter: "Chapter 6",
    icon: "⚡",
    description: "Inertia, Newton's Laws of Motion, momentum, balanced & unbalanced forces."
  },
  {
    id: "work",
    name: "Work, Energy, and Simple Machines",
    chapter: "Chapter 7",
    icon: "⚙️",
    description: "Work done, kinetic & potential energy, power, and mechanical advantage."
  }
];

window.KBC_QUESTIONS = [
  // ==================== SECTOR 1: DESCRIBING MOTION AROUND US (20 Qs) ====================
  {
    id: "m1",
    sector: "motion",
    source: "NCERT Intext",
    question: "An object has moved through a distance. Can its displacement be zero?",
    options: ["No, never", "Yes, if it returns to its starting point", "Yes, only at constant speed", "Only if acceleration is zero"],
    correctIndex: 1,
    explanation: "If an object returns to its initial position, the shortest distance between start and end is zero, so displacement is zero."
  },
  {
    id: "m2",
    sector: "motion",
    source: "NCERT Exercise",
    question: "A farmer walks around a 10 m square field in 40 s. What is his displacement after 2 min 20 s?",
    options: ["10 m", "14.14 m (10√2 m)", "20 m", "40 m"],
    correctIndex: 1,
    explanation: "140 s / 40 s = 3.5 rounds, ending at the opposite corner. Displacement = √(10² + 10²) = 10√2 ≈ 14.14 m."
  },
  {
    id: "m3",
    sector: "motion",
    source: "NCERT Intext",
    question: "When is the magnitude of average velocity equal to average speed?",
    options: ["In circular motion", "At uniform acceleration", "Moving in a straight line in one direction", "When returning to start"],
    correctIndex: 2,
    explanation: "Average velocity equals average speed when distance equals displacement (straight line, no turning back)."
  },
  {
    id: "m4",
    sector: "motion",
    source: "NCERT Exercise",
    question: "A motorboat starts from rest and accelerates at 3.0 m/s² for 8.0 s. How far does it travel?",
    options: ["24 m", "48 m", "96 m", "192 m"],
    correctIndex: 2,
    explanation: "s = ut + ½at² = 0 + ½ × 3 × 8² = 1.5 × 64 = 96 m."
  },
  {
    id: "m5",
    sector: "motion",
    source: "NCERT Example",
    question: "Two postmen 210 yojanas apart walk towards each other at 9 and 5 yojanas/day. When do they meet?",
    options: ["12 days", "15 days", "18 days", "21 days"],
    correctIndex: 1,
    explanation: "Combined speed = 9 + 5 = 14 yojanas/day. Time = 210 / 14 = 15 days."
  },
  {
    id: "m6",
    sector: "motion",
    source: "NCERT Exercise",
    question: "Why is a satellite moving at constant speed in a circular orbit still accelerated?",
    options: ["Its mass changes", "Direction of velocity changes continuously", "Speed increases at poles", "Gravity is zero"],
    correctIndex: 1,
    explanation: "Velocity includes direction; in circular motion, direction changes continuously so velocity changes."
  },
  {
    id: "m7",
    sector: "motion",
    source: "NCERT Concept",
    question: "What does the odometer of an automobile measure?",
    options: ["Instantaneous speed", "Average velocity", "Distance travelled", "Acceleration"],
    correctIndex: 2,
    explanation: "An odometer records the total distance travelled by a vehicle, while the speedometer measures speed."
  },
  {
    id: "m8",
    sector: "motion",
    source: "NCERT Numerical",
    question: "Convert a speed of 36 km/h into m/s.",
    options: ["5 m/s", "10 m/s", "15 m/s", "20 m/s"],
    correctIndex: 1,
    explanation: "Multiply km/h by 5/18: 36 × (5/18) = 10 m/s."
  },
  {
    id: "m9",
    sector: "motion",
    source: "NCERT Numerical",
    question: "A car increases its speed from 20 m/s to 30 m/s in 5 s. What is its acceleration?",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "10 m/s²"],
    correctIndex: 0,
    explanation: "a = (v - u) / t = (30 - 20) / 5 = 10 / 5 = 2 m/s²."
  },
  {
    id: "m10",
    sector: "motion",
    source: "NCERT Concept",
    question: "What physical quantity is represented by the slope of a distance-time graph?",
    options: ["Acceleration", "Displacement", "Speed", "Force"],
    correctIndex: 2,
    explanation: "Slope = Δdistance / Δtime = Speed."
  },
  {
    id: "m11",
    sector: "motion",
    source: "NCERT Concept",
    question: "What physical quantity is given by the area under a velocity-time graph?",
    options: ["Acceleration", "Displacement", "Momentum", "Jerk"],
    correctIndex: 1,
    explanation: "Area under a velocity-time graph (v × t) represents displacement."
  },
  {
    id: "m12",
    sector: "motion",
    source: "NCERT Numerical",
    question: "An athlete completes one round of a circular track of diameter 200 m in 40 s. What is his displacement after 40 s?",
    options: ["200 m", "628 m", "0 m", "100 m"],
    correctIndex: 2,
    explanation: "After 1 complete round (40 s), the athlete returns to the starting point, so displacement is 0 m."
  },
  {
    id: "m13",
    sector: "motion",
    source: "NCERT Numerical",
    question: "A train starting from rest attains a velocity of 20 m/s in 10 s. Find its uniform acceleration.",
    options: ["0.5 m/s²", "2 m/s²", "10 m/s²", "200 m/s²"],
    correctIndex: 1,
    explanation: "a = (v - u) / t = (20 - 0) / 10 = 2 m/s²."
  },
  {
    id: "m14",
    sector: "motion",
    source: "NCERT Concept",
    question: "If a velocity-time graph is a straight line parallel to the time axis, what is the acceleration?",
    options: ["Constant positive", "Constant negative", "Zero", "Infinite"],
    correctIndex: 2,
    explanation: "A horizontal v-t graph means constant velocity, so acceleration is zero."
  },
  {
    id: "m15",
    sector: "motion",
    source: "NCERT Numerical",
    question: "A bus travels 16 m in 4 s and then another 16 m in 2 s. What is its average speed?",
    options: ["4 m/s", "5.33 m/s", "6 m/s", "8 m/s"],
    correctIndex: 1,
    explanation: "Average speed = Total distance / Total time = (16 + 16) / (4 + 2) = 32 / 6 ≈ 5.33 m/s."
  },
  {
    id: "m16",
    sector: "motion",
    source: "NCERT Numerical",
    question: "A car moving at 20 m/s stops in 4 s when brakes are applied. What is its retardation?",
    options: ["5 m/s²", "4 m/s²", "16 m/s²", "80 m/s²"],
    correctIndex: 0,
    explanation: "a = (0 - 20) / 4 = -5 m/s², so retardation is 5 m/s²."
  },
  {
    id: "m17",
    sector: "motion",
    source: "NCERT Concept",
    question: "Which of the following is a vector quantity?",
    options: ["Distance", "Speed", "Displacement", "Time"],
    correctIndex: 2,
    explanation: "Displacement has both magnitude and direction, making it a vector quantity."
  },
  {
    id: "m18",
    sector: "motion",
    source: "NCERT Numerical",
    question: "A stone is dropped from a tower (u = 0) with g = 10 m/s². What is its velocity after 3 s?",
    options: ["10 m/s", "20 m/s", "30 m/s", "45 m/s"],
    correctIndex: 2,
    explanation: "v = u + gt = 0 + 10 × 3 = 30 m/s."
  },
  {
    id: "m19",
    sector: "motion",
    source: "NCERT Numerical",
    question: "How much distance does a car moving at a constant speed of 15 m/s cover in 1 minute?",
    options: ["15 m", "90 m", "450 m", "900 m"],
    correctIndex: 3,
    explanation: "Distance = speed × time = 15 m/s × 60 s = 900 m."
  },
  {
    id: "m20",
    sector: "motion",
    source: "NCERT Concept",
    question: "What is the SI unit of acceleration?",
    options: ["m/s", "m/s²", "km/h", "m²/s"],
    correctIndex: 1,
    explanation: "Acceleration is rate of change of velocity per second, so its SI unit is m/s²."
  },

  // ==================== SECTOR 2: HOW FORCES AFFECT MOTION (20 Qs) ====================
  {
    id: "f1",
    sector: "forces",
    source: "NCERT Intext",
    question: "Which of these has the greatest inertia: a rubber ball, a stone, a bicycle, or a train?",
    options: ["Rubber ball", "Stone", "Bicycle", "Train"],
    correctIndex: 3,
    explanation: "Inertia is directly proportional to mass; a train has the largest mass, hence the greatest inertia."
  },
  {
    id: "f2",
    sector: "forces",
    source: "NCERT Example",
    question: "A player kicks a ball to a teammate, who kicks it to the goal; the keeper catches and kicks it. How many times does velocity change?",
    options: ["2 times", "3 times", "4 times", "5 times"],
    correctIndex: 2,
    explanation: "Velocity changes 4 times: kick 1, kick 2, keeper catching/stopping, and keeper kicking."
  },
  {
    id: "f3",
    sector: "forces",
    source: "NCERT Exercise",
    question: "A constant force acts on a 5 kg mass for 2 s, raising its velocity from 3 m/s to 7 m/s. Find the force.",
    options: ["5 N", "10 N", "20 N", "35 N"],
    correctIndex: 1,
    explanation: "a = (7 - 3)/2 = 2 m/s². F = m × a = 5 × 2 = 10 N."
  },
  {
    id: "f4",
    sector: "forces",
    source: "NCERT Exercise",
    question: "Which needs greater force: accelerating 2 kg at 5 m/s² or 4 kg at 2 m/s²?",
    options: ["2 kg at 5 m/s² (10 N)", "4 kg at 2 m/s² (8 N)", "Both equal", "Cannot be determined"],
    correctIndex: 0,
    explanation: "F₁ = 2 × 5 = 10 N, while F₂ = 4 × 2 = 8 N. So 2 kg at 5 m/s² needs greater force."
  },
  {
    id: "f5",
    sector: "forces",
    source: "NCERT Example 6.6",
    question: "A 1500 kg car moves at a constant velocity of 10 m/s for 5 s. What is the net force acting on it?",
    options: ["1500 N", "3000 N", "15000 N", "0 N"],
    correctIndex: 3,
    explanation: "Constant velocity means zero acceleration (a = 0), so net force F = ma = 0 N."
  },
  {
    id: "f6",
    sector: "forces",
    source: "NCERT Exercise",
    question: "Why do leaves fall when we vigorously shake a tree branch?",
    options: ["Gravity increases", "Inertia of rest of the leaves", "Air reaction force", "Zero friction"],
    correctIndex: 1,
    explanation: "The branch moves suddenly while leaves tend to stay at rest due to inertia of rest, detaching them."
  },
  {
    id: "f7",
    sector: "forces",
    source: "NCERT Concept",
    question: "Newton's First Law of Motion is also known as the:",
    options: ["Law of momentum", "Law of inertia", "Law of action-reaction", "Law of gravitation"],
    correctIndex: 1,
    explanation: "Newton's First Law defines inertia and is called the Law of Inertia."
  },
  {
    id: "f8",
    sector: "forces",
    source: "NCERT Numerical",
    question: "A force of 10 N acts on a body of mass 2 kg at rest. What acceleration is produced?",
    options: ["2 m/s²", "5 m/s²", "20 m/s²", "0.2 m/s²"],
    correctIndex: 1,
    explanation: "a = F / m = 10 / 2 = 5 m/s²."
  },
  {
    id: "f9",
    sector: "forces",
    source: "NCERT Numerical",
    question: "What is the momentum of a 10 kg object moving with a velocity of 4 m/s?",
    options: ["2.5 kg·m/s", "14 kg·m/s", "40 kg·m/s", "160 kg·m/s"],
    correctIndex: 2,
    explanation: "Momentum p = m × v = 10 kg × 4 m/s = 40 kg·m/s."
  },
  {
    id: "f10",
    sector: "forces",
    source: "NCERT Concept",
    question: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    correctIndex: 1,
    explanation: "Force is measured in Newtons (N), where 1 N = 1 kg·m/s²."
  },
  {
    id: "f11",
    sector: "forces",
    source: "NCERT Concept",
    question: "Action and reaction forces in Newton's Third Law always act on:",
    options: ["The same body", "Two different bodies", "At 90° to each other", "Only stationary bodies"],
    correctIndex: 1,
    explanation: "Action and reaction are equal and opposite forces acting on two different interacting bodies."
  },
  {
    id: "f12",
    sector: "forces",
    source: "NCERT Numerical",
    question: "A 1000 kg car accelerates at 2 m/s². What is the net force acting on the car?",
    options: ["500 N", "1000 N", "2000 N", "4000 N"],
    correctIndex: 2,
    explanation: "F = m × a = 1000 kg × 2 m/s² = 2000 N."
  },
  {
    id: "f13",
    sector: "forces",
    source: "NCERT Concept",
    question: "Why does a cricketer pull his hands backward while catching a fast-moving ball?",
    options: ["To decrease ball's mass", "To increase time and reduce impact force", "To increase momentum", "To apply more force"],
    correctIndex: 1,
    explanation: "Increasing the time of impact (Δt) reduces the rate of change of momentum (F = Δp/Δt), hurting less."
  },
  {
    id: "f14",
    sector: "forces",
    source: "NCERT Concept",
    question: "When balanced forces act on a stationary object, the object:",
    options: ["Accelerates", "Moves at increasing speed", "Remains at rest", "Changes its mass"],
    correctIndex: 2,
    explanation: "Net force is zero for balanced forces, so a stationary object stays at rest."
  },
  {
    id: "f15",
    sector: "forces",
    source: "NCERT Numerical",
    question: "If a 4 kg object's momentum is 24 kg·m/s, what is its velocity?",
    options: ["4 m/s", "6 m/s", "20 m/s", "96 m/s"],
    correctIndex: 1,
    explanation: "v = p / m = 24 / 4 = 6 m/s."
  },
  {
    id: "f16",
    sector: "forces",
    source: "NCERT Concept",
    question: "Recoil of a gun after firing a bullet is an example of:",
    options: ["Inertia of rest", "Conservation of momentum", "Balanced forces", "Gravitational pull"],
    correctIndex: 1,
    explanation: "Total momentum before and after firing remains zero; the gun recoils backward as the bullet moves forward."
  },
  {
    id: "f17",
    sector: "forces",
    source: "NCERT Numerical",
    question: "A force of 20 N changes an object's momentum in 4 s. What is the total change in momentum?",
    options: ["5 kg·m/s", "16 kg·m/s", "24 kg·m/s", "80 kg·m/s"],
    correctIndex: 3,
    explanation: "Δp = F × t = 20 N × 4 s = 80 kg·m/s."
  },
  {
    id: "f18",
    sector: "forces",
    source: "NCERT Concept",
    question: "Which type of friction is generally the smallest between the same two surfaces?",
    options: ["Static friction", "Sliding friction", "Rolling friction", "Limiting friction"],
    correctIndex: 2,
    explanation: "Rolling friction is much smaller than sliding or static friction."
  },
  {
    id: "f19",
    sector: "forces",
    source: "NCERT Concept",
    question: "Why do passengers fall forward when a moving bus stops suddenly?",
    options: ["Inertia of motion", "Inertia of rest", "Centrifugal force", "Gravity"],
    correctIndex: 0,
    explanation: "Due to inertia of motion, the upper body keeps moving forward while the feet stop with the bus."
  },
  {
    id: "f20",
    sector: "forces",
    source: "NCERT Numerical",
    question: "A 50 g bullet is fired from a 5 kg rifle at 100 m/s. Find the recoil velocity of the rifle.",
    options: ["0.5 m/s", "1 m/s", "2 m/s", "5 m/s"],
    correctIndex: 1,
    explanation: "m₁v₁ = m₂v₂ → 0.05 kg × 100 = 5 kg × v → v = 5 / 5 = 1 m/s."
  },

  // ==================== SECTOR 3: WORK, ENERGY, AND SIMPLE MACHINES (20 Qs) ====================
  {
    id: "w1",
    sector: "work",
    source: "NCERT Exercise",
    question: "A force of 7 N displaces an object by 8 m in the direction of the force. What is the work done?",
    options: ["15 J", "56 J", "1.14 J", "0 J"],
    correctIndex: 1,
    explanation: "Work done W = F × s = 7 N × 8 m = 56 J."
  },
  {
    id: "w2",
    sector: "work",
    source: "NCERT Example",
    question: "Find the potential energy of a 10 kg object at a height of 6 m. (Take g = 9.8 m/s²)",
    options: ["60 J", "98 J", "588 J", "600 J"],
    correctIndex: 2,
    explanation: "PE = mgh = 10 × 9.8 × 6 = 588 J."
  },
  {
    id: "w3",
    sector: "work",
    source: "NCERT Example",
    question: "To what height must a 1 kg body be raised to gain 1 J of potential energy? (g = 10 m/s²)",
    options: ["0.1 m", "1 m", "10 m", "0.01 m"],
    correctIndex: 0,
    explanation: "1 = 1 × 10 × h → h = 1/10 = 0.1 m."
  },
  {
    id: "w4",
    sector: "work",
    source: "NCERT Example",
    question: "A heart does 1 J of work per beat and beats 72 times in 1 minute. What is its power?",
    options: ["0.83 W", "1.2 W", "72 W", "4320 W"],
    correctIndex: 1,
    explanation: "Total work = 72 J in 60 s. Power P = 72 / 60 = 1.2 W."
  },
  {
    id: "w5",
    sector: "work",
    source: "NCERT Exercise",
    question: "A crane lifts mass m to double the height in double the time. How does its power change?",
    options: ["Doubles", "Halves", "Remains the same", "Becomes four times"],
    correctIndex: 2,
    explanation: "P' = (2W) / (2t) = W / t, so power remains the same."
  },
  {
    id: "w6",
    sector: "work",
    source: "NCERT Simple Machines",
    question: "A lever has an effort arm of 60 cm and a load arm of 15 cm. What is its Mechanical Advantage?",
    options: ["0.25", "4", "45", "75"],
    correctIndex: 1,
    explanation: "MA = Effort Arm / Load Arm = 60 / 15 = 4."
  },
  {
    id: "w7",
    sector: "work",
    source: "NCERT Concept",
    question: "Work done by a force is zero when the angle between force and displacement is:",
    options: ["0°", "45°", "90°", "180°"],
    correctIndex: 2,
    explanation: "At 90°, W = Fs cos(90°) = 0."
  },
  {
    id: "w8",
    sector: "work",
    source: "NCERT Concept",
    question: "If the velocity of a moving body is doubled, its kinetic energy becomes:",
    options: ["Double", "Three times", "Four times", "Eight times"],
    correctIndex: 2,
    explanation: "KE = ½mv², so doubling v makes KE proportional to (2v)² = 4 times."
  },
  {
    id: "w9",
    sector: "work",
    source: "NCERT Numerical",
    question: "A 10 kg body moves with a velocity of 5 m/s. What is its kinetic energy?",
    options: ["25 J", "50 J", "100 J", "125 J"],
    correctIndex: 3,
    explanation: "KE = ½mv² = ½ × 10 × 5² = 5 × 25 = 125 J."
  },
  {
    id: "w10",
    sector: "work",
    source: "NCERT Numerical",
    question: "A 1 kg stone is raised to a height of 10 m (g = 10 m/s²). What is its potential energy?",
    options: ["10 J", "100 J", "1 J", "1000 J"],
    correctIndex: 1,
    explanation: "PE = mgh = 1 × 10 × 10 = 100 J."
  },
  {
    id: "w11",
    sector: "work",
    source: "NCERT Simple Machines",
    question: "What is the Mechanical Advantage (MA) of a simple machine lifting a 150 N load with 50 N effort?",
    options: ["3", "0.33", "100", "7500"],
    correctIndex: 0,
    explanation: "MA = Load / Effort = 150 / 50 = 3."
  },
  {
    id: "w12",
    sector: "work",
    source: "NCERT Simple Machines",
    question: "Which of the following is a Class-1 lever (fulcrum between load and effort)?",
    options: ["Nutcracker", "Tongs", "See-saw", "Wheelbarrow"],
    correctIndex: 2,
    explanation: "A see-saw has its fulcrum in the middle between load and effort (Class-1 lever)."
  },
  {
    id: "w13",
    sector: "work",
    source: "NCERT Concept",
    question: "What is the SI unit of both work and energy?",
    options: ["Watt", "Newton", "Joule", "Erg"],
    correctIndex: 2,
    explanation: "Both work and energy have the SI unit Joule (J)."
  },
  {
    id: "w14",
    sector: "work",
    source: "NCERT Numerical",
    question: "An electric bulb consumes 600 J of energy in 10 s. What is its power?",
    options: ["6 W", "60 W", "600 W", "6000 W"],
    correctIndex: 1,
    explanation: "Power P = Energy / Time = 600 J / 10 s = 60 W."
  },
  {
    id: "w15",
    sector: "work",
    source: "NCERT Concept",
    question: "A stretched rubber band possesses which form of energy?",
    options: ["Kinetic energy", "Elastic potential energy", "Thermal energy", "Nuclear energy"],
    correctIndex: 1,
    explanation: "Energy stored due to deformation or stretching is elastic potential energy."
  },
  {
    id: "w16",
    sector: "work",
    source: "NCERT Numerical",
    question: "How much energy in joules is equal to 1 kilowatt-hour (1 kWh)?",
    options: ["3.6 × 10³ J", "3.6 × 10⁵ J", "3.6 × 10⁶ J", "1000 J"],
    correctIndex: 2,
    explanation: "1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J."
  },
  {
    id: "w17",
    sector: "work",
    source: "NCERT Simple Machines",
    question: "An inclined plane is 4 m long and 1 m high. What is its ideal Mechanical Advantage?",
    options: ["0.25", "3", "4", "5"],
    correctIndex: 2,
    explanation: "For an inclined plane, MA = Length / Height = 4 m / 1 m = 4."
  },
  {
    id: "w18",
    sector: "work",
    source: "NCERT Concept",
    question: "What is the Mechanical Advantage of a single fixed pulley?",
    options: ["0", "1", "2", "4"],
    correctIndex: 1,
    explanation: "A single fixed pulley has MA = 1; it makes work easier by changing the direction of effort."
  },
  {
    id: "w19",
    sector: "work",
    source: "NCERT Concept",
    question: "A coolie walks on a horizontal platform carrying a 20 kg suitcase on his head. Work done against gravity is:",
    options: ["Positive", "Negative", "Zero", "Infinite"],
    correctIndex: 2,
    explanation: "Gravity acts vertically downward while displacement is horizontal (90° angle), so work done against gravity is 0."
  },
  {
    id: "w20",
    sector: "work",
    source: "NCERT Numerical",
    question: "A 2 kg ball is thrown upward and reaches a max height of 5 m (g = 10 m/s²). What is its PE at the top?",
    options: ["10 J", "50 J", "100 J", "200 J"],
    correctIndex: 2,
    explanation: "PE = mgh = 2 × 10 × 5 = 100 J."
  }
];
