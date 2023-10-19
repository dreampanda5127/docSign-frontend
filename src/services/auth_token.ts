import jwtDecode from "jwt-decode";

export type DecodedToken = {
  readonly email: string;
  readonly exp: string;
}

export class AuthToken {
  readonly decodedToken: DecodedToken;

  constructor(readonly token?: string,  expiration?: any) {
    this.decodedToken = { email: "", exp: expiration };
    try {
      if (token) this.decodedToken = jwtDecode(token);
    } catch (e) {
      // console.error('^-^auth error: ', e);
    }
  }

  get expiresAt(): Date {

    return new Date(this.decodedToken.exp);
  }

  get isExpired(): boolean {
    const date = new Date().toUTCString();
    const dateExp = new Date(this.decodedToken.exp).toUTCString();
    var date2 = new Date(date);
    var dateExp2 = new Date(dateExp);
    // console.log('^-^DateCompare : ', date2, dateExp2);
    if(date2 > dateExp2){
      return true;
    }else{
      return false;
    }

  }

  get isAuthenticated(): boolean {
    return !this.isExpired;
  }

  get authorizationString() {
    return `Bearer ${this.token}`;
  }
}
