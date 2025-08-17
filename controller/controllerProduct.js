
const importedModel=require('../model/modelProduct');
const products=importedModel.exportedModel;

exports.getAllProduct=async (req,res)=>{
    const result= await products.find();
    res.json(result);
}
exports.getOneProduct =async (req,res)=>{
    const id=req.params.id;
    const result= await products.findById(id);
    res.json(result);
}
exports.postProduct = async(req, res) => {
   
 const addedProduct = new products(req.body); // Create a new product
    const result=await addedProduct.save()//save to database

       res.json(result);
    
    }
    exports.replaceOrPutProduct=async(req,res)=>{
        const id=req.params.id;
        try{

            const result=await products.findOneAndReplace({_id:id},req.body,{new:true});   
            res.status(201).json(result);
        }
        catch(err){
            console.log(err);
            res.status(404).json(err);
        }
    }
    exports.updateOrPatchProduct=async(req,res)=>{
        const id=req.params.id;
        try{
            const result=await products.findOneAndUpdate({_id:id},req.body);
            res.status(201).json(result);
        }
        catch(err){
            console.log(err)
            res.status(404).json(err);
        }
  }
    exports.deleteOneProduct=async(req,res)=>{
        const id=req.params.id;
        try{
            const result=await products.findByIdAndDelete(id);
            res.status(201).json(result);
        }
        catch(err){
            res.status(404).json(err);
        }
    }