const express=require('express');
const Router=express.Router();
const controllerProduct=require('../controller/controllerProduct');


const ThisfileRouter=Router
.get('/',controllerProduct.getAllProduct)
.get('/:id',controllerProduct.getOneProduct)
.post('/',controllerProduct.postProduct)
.put('/:id',controllerProduct.replaceOrPutProduct)
.patch('/:id',controllerProduct.updateOrPatchProduct)
.delete('/:id',controllerProduct.deleteOneProduct);

exports.exportedRouter=ThisfileRouter;
