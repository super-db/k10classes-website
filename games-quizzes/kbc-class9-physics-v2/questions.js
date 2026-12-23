// KBC: Kyu Bane Crorepati — Featuring Class 9 Physics (Version 2.0)
// 60 Questions (20 per Chapter: 10 Easy, 7 Medium, 3 Hard)
// Includes animated physics visuals for key conceptual questions

window.KBC_SECTORS = [
  {
    id: "motion",
    name: "Describing Motion Around Us",
    chapter: "Chapter 4",
    icon: "🚀",
    description: "10 Easy • 7 Medium • 3 Hard — Graphs, circular motion, displacement & velocity."
  },
  {
    id: "forces",
    name: "How Forces Affect Motion",
    chapter: "Chapter 6",
    icon: "⚡",
    description: "10 Easy • 7 Medium • 3 Hard — Inertia, Newton's Laws, momentum & friction."
  },
  {
    id: "work",
    name: "Work, Energy, and Simple Machines",
    chapter: "Chapter 7",
    icon: "⚙️",
    description: "10 Easy • 7 Medium • 3 Hard — Work, conservation of energy, power & simple machines."
  }
];

window.KBC_QUESTIONS = [
  // ==================== SECTOR 1: DESCRIBING MOTION AROUND US (10 Easy, 7 Medium, 3 Hard) ====================
  // --- EASY (10) ---
  {
    id: "m2_8",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "What does the speedometer of an automobile measure?",
    options: ["Average speed", "Instantaneous speed", "Average velocity", "Total distance"],
    correctIndex: 1,
    explanation: "A speedometer displays the speed of the vehicle at that exact instant (instantaneous speed), whereas the odometer records distance."
  },
  {
    id: "m2_9",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "When an object covers unequal distances in equal intervals of time, its motion is called:",
    options: ["Uniform motion", "Non-uniform motion", "Circular motion", "Translatory rest"],
    correctIndex: 1,
    explanation: "Covering unequal distances in equal time intervals defines non-uniform motion."
  },
  {
    id: "m2_10",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "If the velocity of a moving body decreases uniformly with time, its acceleration is:",
    options: ["Positive", "Zero", "Negative (retardation)", "Infinite"],
    correctIndex: 2,
    explanation: "When final velocity is less than initial velocity, (v - u)/t is negative, known as retardation or deceleration."
  },
  {
    id: "m2_13",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Which of the following is a scalar quantity?",
    options: ["Velocity", "Acceleration", "Speed", "Displacement"],
    correctIndex: 2,
    explanation: "Speed has magnitude only and no specified direction, so it is a scalar quantity."
  },
  {
    id: "m2_14",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "A distance-time graph that is a straight line parallel to the time axis indicates the object is:",
    options: ["Moving at constant speed", "Accelerating uniformly", "At rest", "Moving backward"],
    correctIndex: 2,
    explanation: "Distance does not change as time passes, meaning the object is stationary (at rest)."
  },
  {
    id: "m2_15",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Which equation of motion relates velocity, acceleration, and displacement without involving time?",
    options: ["v = u + at", "s = ut + ½at²", "v² - u² = 2as", "a = (v - u)/t"],
    correctIndex: 2,
    explanation: "The third equation of motion, v² - u² = 2as, connects initial velocity, final velocity, acceleration, and displacement without time t."
  },
  {
    id: "m2_17",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Why are rest and motion considered relative terms?",
    options: ["Because speed is always constant", "Because they depend on the observer's frame of reference", "Because all objects move at the same speed", "Because gravity affects them equally"],
    correctIndex: 1,
    explanation: "A passenger sitting in a moving train is at rest relative to co-passengers, but in motion relative to a person standing on the ground."
  },
  {
    id: "m2_18",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "For a body falling freely near the Earth's surface (ignoring air resistance), which quantity remains constant?",
    options: ["Velocity", "Speed", "Acceleration", "Displacement"],
    correctIndex: 2,
    explanation: "A freely falling body experiences a constant acceleration due to gravity (g ≈ 9.8 m/s²)."
  },
  {
    id: "m2_6",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Exemplar",
    question: "The slope of a velocity-time (v-t) graph gives:",
    options: ["Distance", "Displacement", "Acceleration", "Speed"],
    correctIndex: 2,
    explanation: "Slope of a v-t graph is Δv / Δt, which is the definition of acceleration."
  },
  {
    id: "m2_7",
    sector: "motion",
    difficulty: "easy",
    source: "NCERT Exemplar",
    visual: "uniform_graph",
    question: "Which distance-time graph correctly represents uniform motion of a moving object?",
    options: ["A curved line bending upward", "A straight line inclined to the time axis", "A line parallel to the time axis", "A zigzag line"],
    correctIndex: 1,
    explanation: "In uniform motion, equal distances are covered in equal intervals of time, producing a straight line with a constant non-zero slope."
  },

  // --- MEDIUM (7) ---
  {
    id: "m2_1",
    sector: "motion",
    difficulty: "medium",
    source: "NCERT Exemplar",
    question: "The numerical ratio of displacement to distance for a moving object is:",
    options: ["Always less than 1", "Always equal to 1", "Always more than 1", "Equal to or less than 1"],
    correctIndex: 3,
    explanation: "Displacement is the shortest straight-line distance between two points, so it can equal distance (straight-line one-way motion) or be less than distance, never greater."
  },
  {
    id: "m2_3",
    sector: "motion",
    difficulty: "medium",
    source: "NCERT Exemplar",
    visual: "circular_motion",
    question: "A boy enjoys a merry-go-round moving at a constant speed of 10 m/s. This implies he is:",
    options: ["At rest", "Moving with no acceleration", "In accelerated motion", "Moving with uniform velocity"],
    correctIndex: 2,
    explanation: "Even though speed is constant, the direction of motion changes continuously in a circle, so velocity changes and the motion is accelerated."
  },
  {
    id: "m2_4",
    sector: "motion",
    difficulty: "medium",
    source: "NCERT Exemplar",
    visual: "vt_area",
    question: "Area under a velocity-time (v-t) graph represents a physical quantity whose SI unit is:",
    options: ["m²", "m", "m³", "m/s"],
    correctIndex: 1,
    explanation: "Area under a v-t graph equals velocity × time = displacement, which has the SI unit metre (m)."
  },
  {
    id: "m2_5",
    sector: "motion",
    difficulty: "medium",
    source: "NCERT Exemplar",
    question: "A particle moves in a circular path of radius r. Its displacement after half a circle is:",
    options: ["Zero", "πr", "2r", "2πr"],
    correctIndex: 2,
    explanation: "After half a circle, the particle is at the diametrically opposite point, so the shortest straight-line distance is the diameter = 2r."
  },
  {
    id: "m2_11",
    sector: "motion",
    difficulty: "medium",
    source: "NCERT Concept",
    question: "At any instant during uniform circular motion, the direction of velocity is:",
    options: ["Towards the centre", "Away from the centre", "Along the tangent to the circle", "Perpendicular to the plane"],
    correctIndex: 2,
    explanation: "An object in circular motion moves instantaneously along the tangent to the circular path at that point."
  },
  {
    id: "m2_16",
    sector: "motion",
    difficulty: "medium",
    source: "NCERT Concept",
    question: "In a velocity-time graph, a straight line sloping downward towards the time axis represents:",
    options: ["Uniform acceleration", "Uniform retardation", "Uniform velocity", "Zero displacement"],
    correctIndex: 1,
    explanation: "A straight downward-sloping v-t line shows velocity decreasing at a constant rate, which is uniform retardation."
  },
  {
    id: "m2_19",
    sector: "motion",
    difficulty: "medium",
    source: "NCERT Numerical",
    question: "A cyclist covers 120 m in 15 s and then 180 m in 35 s. What is his average speed?",
    options: ["4 m/s", "5 m/s", "6 m/s", "8 m/s"],
    correctIndex: 2,
    explanation: "Average speed = Total distance / Total time = (120 + 180) / (15 + 35) = 300 / 50 = 6 m/s."
  },

  // --- HARD (3) ---
  {
    id: "m2_2",
    sector: "motion",
    difficulty: "hard",
    source: "NCERT Exemplar",
    question: "If the displacement of an object is proportional to the square of time, the object moves with:",
    options: ["Uniform velocity", "Uniform acceleration", "Increasing acceleration", "Decreasing acceleration"],
    correctIndex: 1,
    explanation: "From s = ut + ½at², when u = 0, s = ½at². Thus s ∝ t² only when acceleration (a) is constant (uniform acceleration)."
  },
  {
    id: "m2_12",
    sector: "motion",
    difficulty: "hard",
    source: "NCERT Concept",
    question: "Can a body have zero velocity at an instant and still be accelerating?",
    options: ["No, zero velocity means zero acceleration", "Yes, like a ball at the highest point of vertical throw", "Only in space", "Only when mass is zero"],
    correctIndex: 1,
    explanation: "At the peak of a vertical throw, a ball's velocity is momentarily 0 m/s, yet gravity still accelerates it downward at g."
  },
  {
    id: "m2_20",
    sector: "motion",
    difficulty: "hard",
    source: "NCERT Numerical",
    question: "A scooter accelerates uniformly from 5 m/s to 25 m/s in 4 s. How far does it travel in this time?",
    options: ["40 m", "50 m", "60 m", "80 m"],
    correctIndex: 2,
    explanation: "a = (25 - 5)/4 = 5 m/s². Distance s = ut + ½at² = 5(4) + ½(5)(4²) = 20 + 40 = 60 m."
  },

  // ==================== SECTOR 2: HOW FORCES AFFECT MOTION (10 Easy, 7 Medium, 3 Hard) ====================
  // --- EASY (10) ---
  {
    id: "f2_2",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Exemplar",
    question: "The inertia of an object tends to cause the object to:",
    options: ["Increase its speed", "Decrease its speed", "Resist any change in its state of motion", "Decelerate due to friction"],
    correctIndex: 2,
    explanation: "Inertia is the inherent property of a body to resist any change in its state of rest or uniform straight-line motion."
  },
  {
    id: "f2_5",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Exemplar",
    visual: "rocket_thrust",
    question: "A rocket works on the principle of conservation of:",
    options: ["Mass", "Energy", "Momentum", "Velocity"],
    correctIndex: 2,
    explanation: "As exhaust gases shoot downward, the rocket gains equal upward momentum, conserving total linear momentum."
  },
  {
    id: "f2_7",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Which physical quantity is the measure of inertia of a body?",
    options: ["Velocity", "Volume", "Mass", "Density"],
    correctIndex: 2,
    explanation: "Greater the mass of an object, greater is its inertia. Thus mass is the quantitative measure of inertia."
  },
  {
    id: "f2_9",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Why are seat belts provided in cars?",
    options: ["To increase speed", "To prevent passengers from lurching forward due to inertia of motion", "To reduce car weight", "To increase friction with the road"],
    correctIndex: 1,
    explanation: "During sudden braking, seat belts apply a backward force to oppose the passenger's inertia of motion."
  },
  {
    id: "f2_10",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Why does beating a dusty carpet with a stick make dust particles come out?",
    options: ["Air pushes the dust", "Carpet moves while dust stays at rest due to inertia of rest", "Gravity pulls dust sideways", "Friction disappears"],
    correctIndex: 1,
    explanation: "The stick sets the carpet in motion, whereas dust particles tend to remain at rest due to inertia of rest and separate."
  },
  {
    id: "f2_12",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Which law of motion gives the quantitative formula F = ma?",
    options: ["First Law", "Second Law", "Third Law", "Law of Gravitation"],
    correctIndex: 1,
    explanation: "Newton's Second Law states that force is proportional to the rate of change of momentum, yielding F = ma."
  },
  {
    id: "f2_15",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "According to Newton's Second Law, applied force is directly proportional to the rate of change of:",
    options: ["Distance", "Momentum", "Energy", "Mass"],
    correctIndex: 1,
    explanation: "Newton's Second Law defines force as F = Δp / Δt, the rate of change of momentum."
  },
  {
    id: "f2_16",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Why does a boat move backward when a person jumps forward from it onto the shore?",
    options: ["Due to water currents", "Due to equal and opposite reaction force on the boat", "Due to inertia of rest", "Due to buoyancy"],
    correctIndex: 1,
    explanation: "By Newton's Third Law, as the person pushes the boat backward to jump forward, the boat moves backward."
  },
  {
    id: "f2_17",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Why is it difficult to walk on a smooth icy surface?",
    options: ["Ice has high inertia", "Friction between shoes and ice is very small", "Gravity is weaker on ice", "Reaction force is zero"],
    correctIndex: 1,
    explanation: "Walking relies on friction to push backward against the ground; ice provides very little friction."
  },
  {
    id: "f2_18",
    sector: "forces",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Balanced forces acting on a stationary object can change its:",
    options: ["Velocity", "Direction", "Shape or size", "Momentum"],
    correctIndex: 2,
    explanation: "Balanced forces have zero net force so they cannot change motion, but they can deform an object's shape or size (e.g., squeezing a balloon)."
  },

  // --- MEDIUM (7) ---
  {
    id: "f2_3",
    sector: "forces",
    difficulty: "medium",
    source: "NCERT Exemplar",
    question: "Which of the following is correct for Newton's Third Law of Motion?",
    options: ["Action and reaction act on the same body", "Action and reaction act on different bodies in opposite directions", "Action is always greater than reaction", "They act in the same direction"],
    correctIndex: 1,
    explanation: "Action and reaction are equal in magnitude, opposite in direction, and always act on two different interacting bodies."
  },
  {
    id: "f2_4",
    sector: "forces",
    difficulty: "medium",
    source: "NCERT Exemplar",
    visual: "frictionless_slide",
    question: "A 2 kg object slides at a constant velocity of 4 m/s on a frictionless table. The force required to keep it moving is:",
    options: ["32 N", "0 N", "2 N", "8 N"],
    correctIndex: 1,
    explanation: "By Newton's First Law, no net force (0 N) is needed to maintain constant velocity on a frictionless surface."
  },
  {
    id: "f2_6",
    sector: "forces",
    difficulty: "medium",
    source: "NCERT Exemplar",
    visual: "sprinkler_spin",
    question: "A lawn water sprinkler starts rotating as soon as water is supplied. This is based on:",
    options: ["Newton's First Law only", "Newton's Third Law and conservation of momentum", "Gravitational pull", "Static friction"],
    correctIndex: 1,
    explanation: "Water jetting out of the nozzles exerts an equal and opposite reaction force on the sprinkler arms, spinning it."
  },
  {
    id: "f2_11",
    sector: "forces",
    difficulty: "medium",
    source: "NCERT Concept",
    question: "If the net external unbalanced force on a body is zero, then its:",
    options: ["Velocity must be zero", "Acceleration is zero", "Momentum is always zero", "Mass becomes zero"],
    correctIndex: 1,
    explanation: "Since F = ma, F = 0 implies acceleration a = 0 (the body stays at rest or moves at constant velocity)."
  },
  {
    id: "f2_13",
    sector: "forces",
    difficulty: "medium",
    source: "NCERT Concept",
    question: "Why are high-jump athletes made to land on a cushioned bed or sand pit?",
    options: ["To bounce higher", "To increase stopping time and reduce impact force", "To decrease momentum change", "To increase friction"],
    correctIndex: 1,
    explanation: "Increasing the time of impact (Δt) lowers the rate of change of momentum (F = Δp/Δt), preventing injury."
  },
  {
    id: "f2_14",
    sector: "forces",
    difficulty: "medium",
    source: "NCERT Concept",
    question: "A fielder pulls his hands backward while catching a fast cricket ball in order to:",
    options: ["Increase the ball's velocity", "Decrease the rate of change of momentum", "Apply greater force on the ball", "Increase impact force"],
    correctIndex: 1,
    explanation: "Increasing the catch duration reduces the rate of change of momentum, reducing the force felt by the hands."
  },
  {
    id: "f2_19",
    sector: "forces",
    difficulty: "medium",
    source: "NCERT Numerical",
    question: "A force of 25 N produces an acceleration of 5 m/s² in a body. What is the mass of the body?",
    options: ["2 kg", "5 kg", "20 kg", "125 kg"],
    correctIndex: 1,
    explanation: "Using F = ma, mass m = F / a = 25 N / 5 m/s² = 5 kg."
  },

  // --- HARD (3) ---
  {
    id: "f2_1",
    sector: "forces",
    difficulty: "hard",
    source: "NCERT Exemplar",
    question: "Which statement is NOT correct for an object moving along a straight path in accelerated motion?",
    options: ["Its speed keeps changing", "Its velocity always changes", "It always falls toward the Earth", "A force is always acting on it"],
    correctIndex: 2,
    explanation: "Accelerated straight-line motion does not require falling toward the Earth (e.g., a car accelerating on a flat road)."
  },
  {
    id: "f2_8",
    sector: "forces",
    difficulty: "hard",
    source: "NCERT Concept",
    question: "A passenger in a moving train tosses a coin vertically and it falls behind him. The train is:",
    options: ["Moving at uniform speed", "Accelerating forward", "Retarding", "Moving in a circle"],
    correctIndex: 1,
    explanation: "While the coin is in the air at constant horizontal speed, the train accelerates forward underneath it, so the coin lands behind."
  },
  {
    id: "f2_20",
    sector: "forces",
    difficulty: "hard",
    source: "NCERT Numerical",
    question: "A 2 kg hammer moving at 6 m/s strikes a nail and stops in 0.02 s. Find the average force on the nail.",
    options: ["60 N", "120 N", "300 N", "600 N"],
    correctIndex: 3,
    explanation: "Magnitude of force F = m(u - v) / t = 2 × (6 - 0) / 0.02 = 12 / 0.02 = 600 N."
  },

  // ==================== SECTOR 3: WORK, ENERGY, AND SIMPLE MACHINES (10 Easy, 7 Medium, 3 Hard) ====================
  // --- EASY (10) ---
  {
    id: "w2_1",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Exemplar",
    visual: "free_fall_energy",
    question: "When a body falls freely towards the Earth, its total mechanical energy:",
    options: ["Increases", "Decreases", "Remains constant", "First increases then decreases"],
    correctIndex: 2,
    explanation: "By the Law of Conservation of Energy, potential energy converts into kinetic energy so total energy (PE + KE) stays constant."
  },
  {
    id: "w2_6",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Exemplar",
    question: "Which one of the following is NOT a unit of energy?",
    options: ["Joule", "Newton-metre", "Kilowatt", "Kilowatt-hour"],
    correctIndex: 2,
    explanation: "Kilowatt (kW) is a unit of power (rate of doing work), whereas joule, N·m, and kWh are units of energy."
  },
  {
    id: "w2_8",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "When a helical spring is compressed, the form of energy stored in it is:",
    options: ["Kinetic energy", "Elastic potential energy", "Thermal energy", "Chemical energy"],
    correctIndex: 1,
    explanation: "Work done in compressing a spring is stored as elastic potential energy due to change in configuration."
  },
  {
    id: "w2_9",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "In a hydroelectric power plant, what is the correct sequence of energy transformation?",
    options: ["Kinetic → Potential → Electrical", "Potential → Kinetic → Electrical", "Electrical → Kinetic → Potential", "Thermal → Potential → Electrical"],
    correctIndex: 1,
    explanation: "Water stored at height (PE) falls to spin turbines (KE), which drive generators to produce electrical energy."
  },
  {
    id: "w2_10",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "What is the commercial unit of electrical energy used in household electricity bills?",
    options: ["Watt", "Joule", "Kilowatt-hour (kWh)", "Horsepower"],
    correctIndex: 2,
    explanation: "1 unit of household electricity equals 1 kilowatt-hour (1 kWh = 3.6 × 10⁶ J)."
  },
  {
    id: "w2_11",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "Which physical quantity is defined as the rate of doing work?",
    options: ["Energy", "Momentum", "Power", "Force"],
    correctIndex: 2,
    explanation: "Power is work done (or energy transferred) per unit time: P = W / t."
  },
  {
    id: "w2_13",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Simple Machines",
    visual: "lever_diagram",
    question: "A wheelbarrow and a nutcracker (where load lies between fulcrum and effort) belong to which class of lever?",
    options: ["Class-1 lever", "Class-2 lever", "Class-3 lever", "Compound pulley"],
    correctIndex: 1,
    explanation: "In a Class-2 lever, the load is positioned between the fulcrum and the applied effort."
  },
  {
    id: "w2_14",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Simple Machines",
    question: "Human tongs and a broom (where effort is applied between fulcrum and load) are examples of:",
    options: ["Class-1 lever", "Class-2 lever", "Class-3 lever", "Inclined plane"],
    correctIndex: 2,
    explanation: "In a Class-3 lever, the effort is located between the fulcrum and the load."
  },
  {
    id: "w2_16",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Simple Machines",
    question: "Winding mountain roads spiral gently upward instead of going straight up because they work as:",
    options: ["A Class-1 lever", "An inclined plane reducing the effort required", "A fixed pulley", "A wheel and axle"],
    correctIndex: 1,
    explanation: "A gentle slope acts as a long inclined plane, increasing Mechanical Advantage and reducing the force needed to climb."
  },
  {
    id: "w2_18",
    sector: "work",
    difficulty: "easy",
    source: "NCERT Concept",
    question: "When an arrow is released from a stretched bow, which energy conversion occurs?",
    options: ["Kinetic → Potential", "Potential → Kinetic", "Thermal → Potential", "Chemical → Kinetic"],
    correctIndex: 1,
    explanation: "The elastic potential energy stored in the stretched bow converts into the kinetic energy of the arrow."
  },

  // --- MEDIUM (7) ---
  {
    id: "w2_2",
    sector: "work",
    difficulty: "medium",
    source: "NCERT Exemplar",
    question: "A car accelerates on a levelled road to 4 times its initial speed. Its potential energy:",
    options: ["Does not change", "Becomes twice", "Becomes 4 times", "Becomes 16 times"],
    correctIndex: 0,
    explanation: "Gravitational PE = mgh depends on height h. On a levelled road, height does not change, so potential energy remains unchanged."
  },
  {
    id: "w2_3",
    sector: "work",
    difficulty: "medium",
    source: "NCERT Exemplar",
    question: "In the case of negative work, the angle between the force and displacement is:",
    options: ["0°", "45°", "90°", "180°"],
    correctIndex: 3,
    explanation: "W = Fs cosθ; when force opposes displacement (θ = 180°), cos 180° = -1, giving negative work."
  },
  {
    id: "w2_5",
    sector: "work",
    difficulty: "medium",
    source: "NCERT Exemplar",
    question: "A girl carries a 3 kg bag on her back and walks 200 m on a levelled road. Work done against gravity is:",
    options: ["6000 J", "6 J", "0.6 J", "Zero"],
    correctIndex: 3,
    explanation: "Gravitational force acts vertically while displacement is horizontal (90° angle), so W = Fs cos 90° = 0."
  },
  {
    id: "w2_7",
    sector: "work",
    difficulty: "medium",
    source: "NCERT Concept",
    question: "Work done by the centripetal force on a stone whirled in a horizontal circle is:",
    options: ["Positive", "Negative", "Zero", "Maximum"],
    correctIndex: 2,
    explanation: "Centripetal force acts radially inward, perpendicular (90°) to the tangential displacement, so work done is zero."
  },
  {
    id: "w2_12",
    sector: "work",
    difficulty: "medium",
    source: "NCERT Simple Machines",
    question: "If a simple machine has a Mechanical Advantage greater than 1, it acts as a:",
    options: ["Speed multiplier", "Force multiplier", "Direction changer only", "Energy creator"],
    correctIndex: 1,
    explanation: "MA = Load / Effort > 1 means a smaller effort lifts a larger load, so the machine multiplies force."
  },
  {
    id: "w2_15",
    sector: "work",
    difficulty: "medium",
    source: "NCERT Simple Machines",
    question: "Why do simple machines NOT reduce the total amount of work required to lift a load?",
    options: ["Because mass increases", "Because reducing effort increases the distance over which effort is applied", "Because gravity increases", "Because power becomes zero"],
    correctIndex: 1,
    explanation: "By conservation of energy, Work = Force × Distance; a machine reduces effort by increasing the distance moved."
  },
  {
    id: "w2_19",
    sector: "work",
    difficulty: "medium",
    source: "NCERT Numerical",
    question: "A 4 kg object is moving with a speed of 3 m/s. What is its kinetic energy?",
    options: ["6 J", "12 J", "18 J", "36 J"],
    correctIndex: 2,
    explanation: "KE = ½mv² = ½ × 4 × 3² = 2 × 9 = 18 J."
  },

  // --- HARD (3) ---
  {
    id: "w2_4",
    sector: "work",
    difficulty: "hard",
    source: "NCERT Exemplar",
    question: "A 10 kg iron sphere and a 3.5 kg aluminium sphere of equal size are dropped together. At 10 m above ground, both have the same:",
    options: ["Acceleration", "Momentum", "Potential energy", "Kinetic energy"],
    correctIndex: 0,
    explanation: "Acceleration due to gravity (g) is independent of mass, whereas momentum, PE, and KE all depend on mass."
  },
  {
    id: "w2_17",
    sector: "work",
    difficulty: "hard",
    source: "NCERT Simple Machines",
    visual: "movable_pulley",
    question: "What is the ideal Mechanical Advantage of a single movable pulley?",
    options: ["0.5", "1", "2", "4"],
    correctIndex: 2,
    explanation: "In a single movable pulley, two rope segments support the load, giving an ideal Mechanical Advantage of 2."
  },
  {
    id: "w2_20",
    sector: "work",
    difficulty: "hard",
    source: "NCERT Numerical",
    question: "A 40 kg boy climbs a 5 m staircase in 10 s (g = 10 m/s²). What is his power?",
    options: ["20 W", "100 W", "200 W", "2000 W"],
    correctIndex: 2,
    explanation: "Work W = mgh = 40 × 10 × 5 = 2000 J. Power P = W / t = 2000 / 10 = 200 W."
  }
];
