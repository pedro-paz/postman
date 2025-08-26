enum AuthorizationEnum {
    BasicAuth = "Basic Auth",
    Jwt = "Bearer Token"
}

interface Authorization {
    type: AuthorizationEnum,
    username: string,
    password: string,
    bearer: string
}

export {Authorization, AuthorizationEnum} 
