


 export class ApiError{
    constructor(success, statusCode,message = "Server Error please try again later"){
        this.success = success,
        this.statusCode = statusCode
        this.message = message;
    }
 
}

export class ApiResponse{
    constructor(success, statusCode, result){
        this.success =success;
        this.statusCode = statusCode,
        this.result = result
    }
}
