#Devtinder apis


//authRouter
-POST/signup
-POST/LOGIN
-post/LOGOUT


-Profilerouter
-GET/profile/view
-PATCH/profile/edit
-PATCH/profile/password


//connectionRequestRouter
-POST/request/send/intersted/:userId
//this is the single dynamic api which can handle all these request

POST /request/review/rejected/:status/:requestId


-POST/request/send/ignored/:userId
-POST/request/review/accepted/:rejected


-GET/user/connection
-GET/user/request/received
-GET/feed  it will get ypu the profile of the other user
 


-STATUS: ignore,intersted,accepted,rejected


