//환경 변수 불러오기
const dotenv = require("dotenv");
dotenv.config();


//의존성
const express = require("express")
const PORT = 3000;

//서버 세팅
const app = express();

app.listen(PORT, () =>{
    console.group(`${PORT}에서 실행중입니다.`)
})

//npm run 01