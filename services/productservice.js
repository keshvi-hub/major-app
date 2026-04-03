const prodModel=require('../models/productModel')

const add=async(data)=>{
    return await prodModel.create(data);
}

const get=async()=>{
    return await prodModel.find().populate('categoryId');
}

const getbyid=async(id)=>{
    return await prodModel.findById(id).populate('categoryId');
}

const remove=async(id)=>{
    return await prodModel.findByIdAndDelete(id);
}

const update=async(id,data)=>{
    return await prodModel.findByIdAndUpdate(id, data, { new: true, runValidators: false });
}
module.exports={add,get,getbyid,remove,update}