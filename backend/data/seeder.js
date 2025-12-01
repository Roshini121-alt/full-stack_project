import fs from "fs";
import path from "path";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import connectDB from "../config/mongoose.js";
import categoryModel from "../models/category.model.js";
import courseModel from "../models/course.model.js";
import userModel from "../models/user.model.js";

dotenv.config();
connectDB();

const __dirname = path.resolve();

const importData = async () => {
  try {
    // 1️⃣ Users
    const usersData = JSON.parse(fs.readFileSync(path.join(__dirname, "/data/users.data.json"), "utf-8"));
    const usersWithHashedPasswords = usersData.map((user) => {
      const salt = bcrypt.genSaltSync(6);
      const hashed = bcrypt.hashSync(user.password, salt);
      return { ...user, password: hashed };
    });

    const createdUsers = await userModel.insertMany(usersWithHashedPasswords);
    const instructorUser = createdUsers.find((u) => u.role === "instructor");

    // 2️⃣ Categories
    const categoriesData = JSON.parse(fs.readFileSync(path.join(__dirname, "/data/category.data.json"), "utf-8"));
    const createdCategories = await categoryModel.insertMany(categoriesData);

    const categoryMap = {};
    createdCategories.forEach((cat) => {
      categoryMap[cat.name.trim().toLowerCase()] = cat._id;
    });

    const getCategoryId = (name) => categoryMap[name.trim().toLowerCase()] || Object.values(categoryMap)[0];

    // Courses
    const courses = [
      {
        title: "Complete Web Developer course 2025",
        description: "This course contains all the topics related to web development",
        price: 599,
        rating: 4,
        topics: ["HTML5", "CSS3", "Javascript"],
        modules: [
          {
            title: "Get Started",
            lessons: [
              { title: "Intro to HTML", videoUrl: "https://go.screenpal.com/player/cTXvlbnq56q?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlbnq56q"} },
              { title: "Intro to CSS", videoUrl: "https://go.screenpal.com/player/cTXvlqnq56t?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlqnq56t"}},
              { title: "Intro to Javascript", videoUrl: "https://go.screenpal.com/player/cTXvlrnq56k?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlrnq56k"} },
            ],
          },
          {
            title: "Core Concept",
            lessons: [
              { title: "Learn with Project", videoUrl: "https://go.screenpal.com/player/cTXvl0nq56m?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvl0nq56m"} },
              { title: "Mini Project", videoUrl: "https://go.screenpal.com/player/cTXvlZnq56K?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlZnq56K"}},
            ],
          },
        ],
        enrolled: "3,000",
        image: "https://www.news-reporter.com/wp-content/uploads/2023/04/Future-Of-Web-Development-1-scaled.webp",
        instructor: instructorUser._id,
        category: getCategoryId("Web Development"),
      },
      {
        title: "Complete DSA course 2025",
        description: "This course explains all the topics with examples",
        price: 699,
        rating: 4.2,
        topics: ["Trees", "Queues", "Stacks", "Graphs", "Patterns"],
        modules: [
          {
            title: "Get Started",
            lessons: [
              { title: "Graphs", videoUrl: "https://go.screenpal.com/player/cTXvotnq53T?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvotnq53T"}},
              { title: "Queues", videoUrl: "https://go.screenpal.com/player/cTXvlmnq5XR?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlmnq5XR"}},
            ],
          },
          {
            title: "Core Concept",
            lessons: [
              { title: "Patterns", videoUrl: "https://go.screenpal.com/player/cTXvltnq5Xj?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvltnq5Xj"} },
              { title: "Easy to Advance Level", videoUrl: "https://go.screenpal.com/player/cTXvl8nq5lu?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvl8nq5lu"}},
            ],
          },
        ],
        enrolled: "3,150",
        image: "https://media.geeksforgeeks.org/wp-content/uploads/20220602132441/CompleteRoadmaptolearnDataStructureandAlgorithms.png",
        instructor: instructorUser._id,
        category: getCategoryId("Data Structores and Algorithms"),
      },
      {
        title: "Complete AI Prompt Engineer course 2025",
        description: "This course contains all the topics which makes you hero from zero",
        price: 499,
        rating: 4.5,
        topics: ["Prompt techniques", "LLMs", "NLP"],
        modules: [
          {
            title: "Get Started",
            lessons: [{ title: "ChatGPT-5", videoUrl: "https://go.screenpal.com/player/cTXvXHnq5jg?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvXHnq5jg"}}],
          },
          {
            title: "Core Concept",
            lessons: [
              { title: "Full course", videoUrl: "https://go.screenpal.com/player/cTXvltnq5X1?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvltnq5X1"} },
              { title: "Full course-2", videoUrl: "https://go.screenpal.com/player/cTXvltnq5Xh?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvltnq5Xh"} },
            ],
          },
        ],
        enrolled: "6,500",
        image: "https://cdn.pixabay.com/photo/2023/02/05/01/09/artificial-intelligence-7768524_1280.jpg",
        instructor: instructorUser._id,
        category: getCategoryId("Artificial Intelligence"),
      },
      {
        title: "Complete UI/UX Design course 2025",
        description: "This course contains all the topics related to UI Design from Basics to Advanced",
        price: 799,
        rating: 4.5,
        enrolled: "1,560",
        topics: ["Typography", "Color Theory", "Layout and Spacing"],
        modules: [
          {
            title: "Get Started",
            lessons: [
              { title: "Design", videoUrl: "https://go.screenpal.com/player/cTXvDnnq5Zd?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvDnnq5Zd"}},
              { title: "Figma", videoUrl: "https://go.screenpal.com/player/cTXvDnnq5Zd?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvDnnq5Zd"} },
            ],
          },
          {
            title: "Core Concept",
            lessons: [
              { title: "Full Course", videoUrl: "https://go.screenpal.com/player/cTXvbenq5vn?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvbenq5vn"} },
            ],
          },
        ],
        image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/2e948896757753.5eb58c727d672.png",
        instructor: instructorUser._id,
        category: getCategoryId("UI/UX Design"),
      },
      {
        title:"Complete Full Stack Developer course 2025",
        description:"This course covers all the topics related to Full Stack to become a pro-developer",
        price:899,
        rating:4,
        topics:["HTML5","CSS3","Javascript","NodeJS","ReactJS"],
        modules:[
            {
              title: "Get Started",
              lessons: [
                { title: "Intro to HTML", videoUrl: "https://go.screenpal.com/player/cTXvlbnq56q?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlbnq56q"} },
                { title: "Intro to CSS", videoUrl: "https://go.screenpal.com/player/cTXvlqnq56t?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlqnq56t"}},
                { title: "Intro to Javascript", videoUrl: "https://go.screenpal.com/player/cTXvlrnq56k?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlrnq56k"} },
              ],
            },
            {
              title: "Core Concept",
              lessons: [
                { title: "Learn with Project", videoUrl: "https://go.screenpal.com/player/cTXvl0nq56m?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvl0nq56m"} },
                { title: "Mini Project", videoUrl: "https://go.screenpal.com/player/cTXvlZnq56K?width=100%&height=100%&ff=1&title=0", type: "video",content: {videoId: "cTXvlZnq56K"}},
              ],
            },
        ],
        enrolled:"2,820",
        image:"https://blog.eduonix.com/wp-content/uploads/2018/09/Full-Stack-Developer.jpg",
        instructor:instructorUser.id,
        category:getCategoryId("Web Development"),
     },
    ];

    await courseModel.insertMany(courses);
    console.log(" Data successfully added to database!");
    process.exit();
  } catch (err) {
    console.error(`Error while adding data: ${err}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  await courseModel.deleteMany();
  await categoryModel.deleteMany();
  await userModel.deleteMany();
  console.log(" Data destroyed");
  process.exit();
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}

