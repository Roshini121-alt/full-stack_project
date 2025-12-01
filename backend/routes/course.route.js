import express from "express"
import { getCourses,getCourseById, enrollStudentInCourse, getMyCourses, updateLessonStatus, getUserCourseProgress } from "../controllers/course.controller.js"
import { authMiddleware } from "../middlewares/authMiddleware.js"

const courseRouter=express.Router()

//get all courses
courseRouter.get("/",getCourses)

//get my purchased courses 
courseRouter.get("/my-courses",authMiddleware,getMyCourses)

//get details of a course against id
courseRouter.get("/:id",getCourseById)

//enroll user after purchase
courseRouter.post("/:id/enroll",authMiddleware,enrollStudentInCourse)

//update lesson progress
courseRouter.post("/lessons/:lessonId/status",authMiddleware,updateLessonStatus)

//get/fetch lesson progress
courseRouter.get("/progress/:courseId",authMiddleware,getUserCourseProgress)


export default courseRouter