import { CognitoUserPool } from "amazon-cognito-identity-js";

const poolData = {
  UserPoolId: "ap-south-1_PwqBUyZsU",
  ClientId: "5v56n0mr3hkfkdgbkkb65gnags"
};

export default new CognitoUserPool(poolData);



