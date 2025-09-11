// this is the verification page for the email that we send to the user it shown on the email 

import {Font, Head, Heading, Html, Preview, Row, Section, Text } from "@react-email/components";

interface VerificationEmailProps {
    username:string;
    otp:string;
}

export default function VerificationEmail({username,otp}:VerificationEmailProps){
    return(
        <Html lang="en" dir="ltr">
            <Head>
                <title>Verification Code</title>
                <Font 
                    fontFamily="roboto"
                    fallbackFontFamily='Verdana'
                    webFont={{
                        url:'https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2',format:'woff2'
                    }}
                    fontWeight={400}
                    fontStyle='normal'
                />
            </Head>
            <Preview>Here&apos;s your verification code:{otp}</Preview>
            <Section>
                <Row>
                    <Heading as="h2"> Hello {username},</Heading>
                </Row>
                <Row>
                    <Text>
                        Thank you for registering.Please use the  following verification  code to complete the registration:
                    </Text>
                </Row>
                <Row>
                    <Text>{otp}</Text>
                </Row>
                <Row>
                    <Text>
                        If you did not request this code please ignore this email.
                    </Text>
                </Row>
            </Section>
        </Html>
    )
}