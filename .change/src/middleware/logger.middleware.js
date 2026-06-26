const axios  = require("axios");
require("dotenv").config();
const logApi = process.env.LOG_API;

const allowedStack = [
    "backend",
    "frontend"
];
const allowedBackendPackages = [
    "cache",
    "controller",
    "cron_job",
    "db",
    "domain",
    "handler",
    "repository",
    "route",
    "service"
];

const allowedFrontendPackages = [
  "api",
  "component",
  "hook",
 "page",
  "state",
  "style"
];

const allowedCommonPackages = [
 "auth",
"config",
"middleware",
 "utils"
];

const allowedLevels = ["debug",
 "info",
"warn",
"error",
"fatal"
];

async function Log(stack,level,package,message) {
try {   
    if(!allowedStack.includes(stack)){
        throw new Error("invalid stack");
    }
   if(!allowedLevels.includes(level)){
    throw new Error("invalid Levels");
   }
   if(stack  === "frontend"){
  if (
    !allowedFrontendPackages.includes(package) &&
    !allowedCommonPackages.includes(package)
) {
    throw new Error("Invalid backend package");
}
}
if(stack === "backend"){
   if (
    !allowedBackendPackages.includes(package) &&
    !allowedCommonPackages.includes(package)
) {
    throw new Error("Invalid backend package");
}
}

if(typeof message !== "string" || message.trim() === ""){
    throw new Error("Invalid message");
}

        console.log(process.env.access_token);


const response = await axios.post(logApi,{
    stack,
    level,
    package,
    message
},
     {  headers: {
          Authorization: `Bearer ${process.env.access_token}`,
                    "Content-Type": "application/json"
                }
            }
);

return response.data;
  
} catch (error) {
   console.error(error.response?.data || error.message);
throw error;
}
}


module.exports = Log;