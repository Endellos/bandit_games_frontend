interface TokenParsed {
    sub: string;
    preferred_username?: string;
    email?: string;
    given_name?: string;
    family_name?: string;
}

export default TokenParsed;