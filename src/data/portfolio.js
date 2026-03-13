import { FaLinkedin, FaGithub, FaEnvelope, FaCode, FaPaintBrush, FaMobileAlt, FaRobot, FaDatabase, FaTools, FaLaptopCode } from "react-icons/fa";

export const personalDetails = {
    name: "Krishna Suhas Haripuram",
    role: "Full Stack Developer | App Developer | UI/UX Designer",
    tagline: "Crafting Digital Experiences with Passion",
    about: "I'm an Artificial Intelligence and Data Science graduate who enjoys building technology-driven solutions. I work as a Web and App Developer with a strong interest in AI and machine learning, focusing on creating scalable applications and intelligent systems. I like turning innovative ideas into practical products that solve real-world problems. I'm always curious to learn new technologies, improve my skills, and use technology to build meaningful digital solutions.",
    social: {
        github: "https://github.com/ksuhas2424",
        linkedin: "http://www.linkedin.com/in/krishna-suhas-haripuram-hks24",
    },
    email: "krishnasuhasharipuram@gmail.com",
    phone: "+91 85001 97286"
};

export const skills = [
    { name: "PYTHON", icon: "SiPython", color: "#3776AB", darkColor: "#FFD43B" },
    { name: "WEB DEVELOPMENT", icon: "FaLaptopCode", color: "#E34F26", darkColor: "#E34F26" },
    { name: "ANDROID DEVELOPMENT", icon: "SiAndroid", color: "#3DDC84", darkColor: "#3DDC84" },
    { name: "IOS", icon: "SiApple", color: "#000000", darkColor: "#FFFFFF" },
    { name: "FLUTTER", icon: "SiFlutter", color: "#02569B", darkColor: "#54C5F8" },
    { name: "MACHINE LEARNING", icon: "SiScikitlearn", color: "#F7931E", darkColor: "#F7931E" },
    { name: "DEEP LEARNING", icon: "SiPytorch", color: "#EE4C2C", darkColor: "#EE4C2C" },
    { name: "DATA ANALYSIS", icon: "SiPandas", color: "#150458", darkColor: "#FFFFFF" },
    { name: "MYSQL", icon: "SiMysql", color: "#4479A1", darkColor: "#F29111" },
    { name: "GITHUB", icon: "SiGithub", color: "#181717", darkColor: "#FFFFFF" },
    { name: "TENSORFLOW", icon: "SiTensorflow", color: "#FF6F00", darkColor: "#FF6F00" },
    { name: "FIREBASE", icon: "SiFirebase", color: "#FFCA28", darkColor: "#FFCA28" },
    { name: "REACT", icon: "SiReact", color: "#61DAFB", darkColor: "#61DAFB" },
    { name: "NEXT.JS", icon: "SiNextdotjs", color: "#000000", darkColor: "#FFFFFF" },
    { name: "DOCKER", icon: "SiDocker", color: "#2496ED", darkColor: "#2496ED" },
];

export const projects = [
    {
        id: 1,
        title: "Anti Sleep Alarm For Drivers",
        description: "An IoT-based safety system that uses real-time eye blink and head movement detection to alert drowsy drivers with an audible alarm, helping prevent accidents caused by fatigue on long journeys.",
        tech: ["IoT", "Python", "OpenCV", "Raspberry Pi", "Computer Vision"],
        github: "https://github.com/ksuhas2424",
        demo: "",
        image: "/anti-sleep-alarm.jpg"
    },
    {
        id: 2,
        title: "Blaze Stream",
        description: "An Android application that provides an ad-free YouTube experience with background playback and a privacy-focused design — a popular open-source alternative client built for a distraction-free viewing experience.",
        tech: ["Java", "Android Studio", "YouTube API", "Firebase"],
        github: "https://github.com/ksuhas2424",
        demo: "",
        image: "/blaze-stream.jpeg",
        isLogo: true
    },
    {
        id: 3,
        title: "Credit Card Fraud Detection",
        description: "A Machine Learning solution for detecting fraudulent credit card transactions by training and evaluating multiple classification algorithms on a labeled dataset to identify the most accurate and reliable model.",
        tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
        github: "https://github.com/ksuhas2424",
        demo: "",
        image: "/credit-card-fraud-detection.jpg"
    },
    {
        id: 4,
        title: "Skin Cancer Prediction",
        description: "A deep learning model leveraging Transfer Learning (MobileNet/ResNet) to classify skin lesion images for early-stage cancer detection, achieving high diagnostic accuracy to assist medical professionals.",
        tech: ["Python", "TensorFlow", "Transfer Learning", "Keras", "OpenCV"],
        github: "https://github.com/ksuhas2424",
        demo: "",
        image: "/skin-cancer-prediction.jpg"
    }
];

export const services = [
    {
        id: 1,
        title: "Web Development",
        description: "Building responsive, high-performance web applications using modern frameworks like React.",
        icon: FaCode,
    },
    {
        id: 2,
        title: "App Development",
        description: "Developing native Android applications with Java/Kotlin and Firebase integration.",
        icon: FaMobileAlt,
    },
    {
        id: 3,
        title: "UI/UX Design",
        description: "Creating intuitive, user-centric interfaces and interactive prototypes in Figma.",
        icon: FaPaintBrush,
    },
    {
        id: 4,
        title: "AI Chatbot Integration",
        description: "Building and integrating intelligent AI chatbots powered by modern LLMs for automated support and enhanced user interaction.",
        icon: FaRobot,
    },
];

