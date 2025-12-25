const express=require("express")
const router=express.Router()
const usercontrolles=require("../controlles/userControlles")

router.get('/',usercontrolles.finduser)
router.get('/getoneuser/:id',usercontrolles.findbyid)
router.post('/adduser',usercontrolles.insert)
router.delete('/',usercontrolles.deleteuser)
router.patch('/',usercontrolles.updateuser)
module.exports=router
