# backend me 

# services  

# dao data access object
we make it because sometimes if we have to change the mongodb database to mysql database in future
to dao ko change kr denge to baaki saari cheeje ek jaisi chlne wali

# generally log route banate controller banate and ruk jaate but hum yaha ek step further bhi jayenge
# utils banayenge utiliy function


# typescript aapko kayi saare errors pehle se hi de deta


# 1st stage me apan ne code likha basic backend jamaya phir modularise ya structure kiya code ko folder structure me daala 
# ab 2nd stage me error handling kahi par bhi error aaye to kaise handle kare

# Error Handler 
basically applied or implemented on three levels
-- 1st one is on app.js level all the errors on the application is handle by it 

--2nd one is on services and dao level
yaha par req,res ka access nhi hota to yaha errors ko through krte  aur wo sab pura kona catch krta hai app.js

--3rd one on constroller level yaha par req,res ka access hota to yaha thoda alg hota


# controlleres me to try and catch block ka use karke kr hi skte res.send krdenge

# baaki mainly inme services me use krte apperror ko jaise conflicterror hogya ya notfounderror hogya


# error me phaste to problem aa jaati
# abhi 1:43 par to duplicacy error to dao de raha 



# jwt token looks like this 
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Y2ZjMzQwZTUzOTY5MjA2YzAzMmM3ZiIsImlhdCI6MTc1ODQ0NjQwMCwiZXhwIjoxNzU4NDQ2NzAwfQ.ijVwaw8tRnNWXzwidjaAS23ZlBz6sZACYrO1KXyqydw"
