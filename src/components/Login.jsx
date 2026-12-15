import { useState, useContext } from "react";
import { axiosBasedAPI as api } from "../api/client";
// https://ant.design/components/form
import { Form, Input, Button, Flex, Alert, Typography } from "antd";

import Theme from "../context/Theme";
import whiteLogo from "../assets/SwitchOpen.png";
import blackLogo from "../assets/SwitchOpenBlack.png";

const Login = ({setToken}) => {
    const [serverError, setServerError] = useState("");

    const onFinish = values => {
        api
            .post("/login", {
                name: values.username,
                password: values.password,
            })
            .then( (response) => {
                const token = response.data;
                localStorage.setItem("access_token", token);
                setToken(token)
            })
            .catch(error => {
    
                if (error.response?.status === 401) {
                    setServerError("Nom d’utilisateur ou mot de passe incorrect.");
                } else if (!error.response) {
                    setServerError("Impossible de joindre le serveur.");
                } else {
                    let messages = error.response.data.errors

                
                    let formatedMessages  = messages
                        .map(item => item.message)
                        .join("\n");

                    setServerError(formatedMessages);
                }
            })
    };

    //TODO here : frontend validation,
    // Probably better to use the 'rules' props of items
    // Have to check the docs, not sure.
    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
        setServerError(errorInfo.message)
    };

    return(
        <Flex vertical style={{ minHeight: "90vh", width: "100%" }}>
             <nav>
                <a href="/"
                style={{display: "flex", flexDirection:"column", justifyContent: "flex-start", alignItems: "center", padding: "20px 24px",
                }}>
                    <Flex vertical align="center">
                       <img
                        src={useContext(Theme).theme === "light" ? blackLogo : whiteLogo} 
                        alt="SwitchOpen logo" 
                        style={{display: "block", height: 50, width: "auto"}} />
                        <Typography.Title >SwitchOpen</Typography.Title>
                    </Flex>

                </a>
            </nav>
            <Flex align="center" justify="center" style={{flex: 1}}>
                <Form
                    name="basic"
                    labelCol={{ span: 8 }}
                    wrapperCol={{ span: 16 }}
                    style={{ maxWidth: 600, padding:'1rem' }}
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    autoComplete="off"
                    styles={{height:'100%'}}
                >
                    {serverError && (
                        <Form.Item wrapperCol={{span:24}}>
                            <Flex align="center" justify="center">
                                <Alert
                                    type="error"
                                    showIcon
                                    description={serverError}
                                />
                            </Flex>
                            
                        </Form.Item>
                    )}
                    <Form.Item
                        label="Username"
                        name="username"
                        rules={[
                            { required: true, message: 'Please input your username!' },
                            {min:3,max:50,message:""}
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[{ required: true, message: 'Please input your password!' }]}
                    >
                        <Input.Password />
                    </Form.Item>

                    <Form.Item wrapperCol={{ span: 24 }} style={{paddingLeft:'1rem'}}>

                            <Typography.Text type="secondary">
                                <span style={{color:'red'}}>*</span>: Field markex with a star (<span style={{color:'red'}}>*</span>) are required.
                            </Typography.Text>

                    </Form.Item>

                    <Form.Item label={null}>
                        <Button type="primary" htmlType="submit">
                            Submit
                        </Button>
                    </Form.Item>
                </Form>
            </Flex>   
        </Flex>

    )
}

export default Login;