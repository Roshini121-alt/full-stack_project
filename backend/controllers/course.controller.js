import courseModel from "../models/course.model.js";
import lessonProgressModel from "../models/lessonProgress.model.js";

export const getCourses=async (req,res)=>{
    try{
        //get all courses from the database
        const courses=await courseModel.find({})
            .populate('category','name')
            .populate('instructor','name')
        res.status(200).json(courses)
    }catch(err){
        return res.status(500).json({message:"Server error!"})
    }
}


export const getCourseById=async (req,res)=>{
    try{
        const id=req.params.id
        const course=await courseModel.findById(id)
            .populate('category','name')
            .populate('instructor','name')
        
        if(!course){
            return res.status(404).json({message:"Course not found!"})
        }

        return res.status(200).json(course)
    }catch(err){
        return res.status(500).json({message:"Server error!"})
    }
}

//enroll user into course after payment/give course access after payment
export const enrollStudentInCourse=async (req,res)=>{
    //course id from req
    //fetch course id from database
    try{
        const {id}=req.params
        const course=await courseModel.findById(id)

        if(!course){
            return res.status(404).json({message:"Course not found!"})
        }

        //validate if user is already purchased
        if(course.enrolledStudents.includes(req.user._id)){
            return res.status(400).json({message:"User is already enrolled in course"})
        }

        //update user id into enrolledStudents array
        course.enrolledStudents.push(req.user._id)

        //above is updated in local variable so 
        //update course in database 
        await course.save()
        return res.status(200).json({message:"User is enrolled in course successfully!"})
    }catch(err){
        console.error(err);
        return res.status(500).json({message:"Server error!"})
    }
}


//fetch the enrolled user courses
export const getMyCourses=async(req,res)=>{
    //get my courses
    try{
        console.log("User:", req.user)
        const courses=await courseModel.find({enrolledStudents:req.user._id}).populate("instructor").populate("category")
        return res.status(200).json(courses)
    }catch(err){
        return res.status(500).json({message:"Server error!"})
    }

}


// POST /api/courses/lessons/:lessonId/status
export const updateLessonStatus = async (req, res) => {
  try {
    const { lessonId } = req.params;
    const { status } = req.body;

    // Make sure user is logged in
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!lessonId || !status) {
      return res.status(400).json({ message: "Lesson ID and status are required" });
    }

    const progress = await lessonProgressModel.findOneAndUpdate(
      { userId, lessonId },
      { status },
      { new: true, upsert: true } // creates if not exist
    );

    return res.status(200).json({
      message: "Lesson status updated successfully",
      progress
    });

  } catch (error) {
    console.error("Lesson Status Update Error:", error);
    return res.status(500).json({
      message: "Failed to update lesson status"
    });
  }
};


export const getUserCourseProgress=async (req,res)=>{
    try{
        const userId = req.user?.id || req.user?._id;

        const progress = await lessonProgressModel.find({ userId });

        return res.status(200).json(progress);
    }catch(err){
        res.status(500).json({ message: "Failed to fetch progress" });
        console.log("error while getting progess",err)
    }
}