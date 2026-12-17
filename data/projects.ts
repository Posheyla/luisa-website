export const projects = [
  {
    title: "Occlusion-Aware Safety-Critical Navigation",
    description:
      "Implemented an occlusion-aware safety filter using backup Control Barrier Functions and reachable occupancy prediction to anticipate hidden dynamic obstacles. Investigated adaptive constraint refinement for offline intersample verification.",
    media: "/occlusion.gif",
    mediaType: "image",
    tags: [
      "MATLAB",
      "CoppeliaSim",
      "Backup CBF",
      "Reachability",
      "QP",
    ],
    github:
      "https://github.com/Posheyla/occlusion-aware-safety-critical-navigation",
  },
  {
    title: "Decentralized Multi-Robot Collision Avoidance",
    description:
      "Developed and compared ORCA and CBF-QP controllers for differential-drive robots, evaluating collision avoidance, navigation efficiency, scalability, and deadlock behavior.",
    media: "/multi-robot.gif",
    mediaType: "image",
    tags: [
      "MATLAB",
      "CoppeliaSim",
      "ORCA",
      "CBF-QP",
      "Multi-Robot Systems",
    ],
    github:
      "https://github.com/Posheyla/multi-robot-collision-avoidance",
  },
  {
    title: "Obstacle-Aware Quadrotor Navigation",
    description:
      "Developed an obstacle-aware quadrotor navigation system integrating 3D RRT* path planning with CLF-CBF-QP safety-critical control.",
    media: "/quadrotor.mp4",
    mediaType: "video",
    tags: [
      "MATLAB",
      "CoppeliaSim",
      "RRT*",
      "CLF-CBF-QP",
      "Control Systems",
    ],
    github:
      "https://github.com/Posheyla/quadrotor-rrt-clf-cbf-control",
  },
  {
    title: "Generalized Quantum Signal Processing",
    description:
      "Implemented Generalized Quantum Signal Processing (GQSP) for Hamiltonian simulation and analyzed approximation accuracy and complexity scaling.",
    media: "/quantum.png",
    mediaType: "image",
    tags: [
      "Python",
      "Qiskit",
      "Quantum Computing",
      "Optimization",
    ],
    github:
      "https://github.com/Posheyla/generalized-qsp-hamiltonian-simulation",
  },
  {
    title: "AI-Based Recycling Sorting System",
    description:
      "Designed an automated recycling sorting system using an ABB IRB360 delta robot integrated with computer vision and real-time material classification.",
    media: "/delta.mp4",
    mediaType: "video",
    tags: [
      "Python",
      "CNN",
      "Computer Vision",
      "CoppeliaSim",
      "ABB IRB360",
    ],
    github:
      "https://github.com/Posheyla/waste-sorting-system-ROS-Coppelia",
  },
  {
    title: "SenseAhead Smart Shirt",
    description:
      "Developed a wearable health monitoring system integrating ECG, SpO2, temperature, and IMU sensors with real-time visualization and motion segmentation.",
    media: "/wearable.png",
    mediaType: "image",
    objectFit: "contain",
    tags: [
      "Arduino",
      "Sensors",
      "Wearables",
      "Signal Processing",
      "IoT",
    ],
    github:
      "https://github.com/Posheyla/SenseAhead--Smart-T-shirt-for-Vital-Sign-Monitoring",
  },
];