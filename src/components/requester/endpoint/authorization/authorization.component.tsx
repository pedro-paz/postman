import { ChangeEvent } from "react"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "state/store";
import { editCurrentAuthorization, selectCurrentTab } from "state/slices";
import VariableInput from "components/requester/variable-input/variable-input";
import { AuthorizationEnum } from "models/requester/authorization";


const AuthorizationComponent = () => {
    const {endpoint} = useSelector(selectCurrentTab) ?? {}
    const dispatch = useDispatch<AppDispatch>();

    const onAuthorizationChange = (e: ChangeEvent<HTMLSelectElement>) => {
        dispatch(editCurrentAuthorization({
          ...endpoint.authorization, type: e.currentTarget.value as AuthorizationEnum 
        }))
    }

    const onUserNameChanged = (value: string) => {
        dispatch(editCurrentAuthorization({
          ...endpoint.authorization, username: value
        }))
    }

    const onPasswordChanged = (value:string) => {
        dispatch(editCurrentAuthorization({
          ...endpoint.authorization, password: value
        }))
    }

    const onBearerChanged = (value:string) => {
        dispatch(editCurrentAuthorization({
          ...endpoint.authorization, bearer: value
        }))
    }


    return <>
        <div>
            <select value={endpoint.authorization?.type} onChange={onAuthorizationChange}>
                <option>No Auth</option>
                <option value={AuthorizationEnum.BasicAuth}>{AuthorizationEnum.BasicAuth}</option>
                <option value={AuthorizationEnum.Jwt}>{AuthorizationEnum.Jwt}</option>
            </select>
            {
                endpoint.authorization?.type == AuthorizationEnum.BasicAuth && 
                <div>
                    <VariableInput value={endpoint.authorization?.username} placeholder="Username" onChange={onUserNameChanged}/>
                    <VariableInput value={endpoint.authorization?.password} placeholder="Password" onChange={onPasswordChanged}/>
                </div>
            }
            {
                endpoint.authorization?.type == AuthorizationEnum.Jwt && 
                <div>
                    <VariableInput value={endpoint.authorization?.bearer} placeholder="Bearer Token" onChange={onBearerChanged}/>
                </div>
            }
        </div>
    </>
}

export default AuthorizationComponent