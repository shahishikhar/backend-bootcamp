import { json } from "body-parser";
import express from "express";


//get all user
export const getUsers =(req,res)=>{
    console.log(req);     //req=>(headers,query,body,params)
    res.status(201).json({message:"This return all users"})
}

//create user
export const createUser =(req,res)=>{
    const userData = req.body;
    res.json({message:"user created successfully",data:userData})
}



//get params user
export const getParamUser=(req,res)=>{
    const params = req.params;
    res.json({message:"The params is ",params})
}