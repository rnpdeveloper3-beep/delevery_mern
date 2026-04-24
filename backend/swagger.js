const authSwagger = {
  tags: [
    {
      name: "Auth",
      description: "Authentication and OTP APIs",
    },
  ],

  paths: {
    "/api/v1/auth/sms-send-otp": {
      post: {
        tags: ["Auth"],
        summary: "Send OTP to phone",
        description: "Sends SMS OTP to the provided phone number",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/SmsSendOtpRequest",
              },
              example: {
                phone: "+916381839961",
              },
            },
          },
        },
        responses: {
          200: {
            description: "SMS OTP sent successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonSuccessResponse",
                },
              },
            },
          },
          400: {
            description: "Invalid request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonErrorResponse",
                },
              },
            },
          },
        },
      },
    },

    "/api/v1/users/register": {
      post: {
        tags: ["Auth"],
        summary: "Register user",
        description: "Registers a user with avatar upload",
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                $ref: "#/components/schemas/RegisterUserRequest",
              },
            },
          },
        },
        responses: {
          201: {
            description: "User registered successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonSuccessResponse",
                },
              },
            },
          },
          400: {
            description: "Invalid request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonErrorResponse",
                },
              },
            },
          },
        },
      },
    },

    "/api/v1/auth/sms-verify-otp": {
      post: {
        tags: ["Auth"],
        summary: "Verify phone OTP",
        description: "Verifies SMS OTP for the provided phone number",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/SmsVerifyOtpRequest",
              },
              example: {
                phone: "+916381839961",
                otp: "283868",
              },
            },
          },
        },
        responses: {
          200: {
            description: "SMS OTP verified successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonSuccessResponse",
                },
              },
            },
          },
          400: {
            description: "Invalid OTP or request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonErrorResponse",
                },
              },
            },
          },
        },
      },
    },

    "/api/v1/auth/send-otp": {
      post: {
        tags: ["Auth"],
        summary: "Send OTP to email",
        description: "Sends email OTP to the provided email address",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/EmailSendOtpRequest",
              },
              example: {
                email: "shrinivasan564@gmail.com",
              },
            },
          },
        },
        responses: {
          200: {
            description: "Email OTP sent successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonSuccessResponse",
                },
              },
            },
          },
          400: {
            description: "Invalid request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonErrorResponse",
                },
              },
            },
          },
        },
      },
    },

    "/api/v1/auth/verify-otp": {
      post: {
        tags: ["Auth"],
        summary: "Verify email OTP",
        description: "Verifies email OTP for the provided email address",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/EmailVerifyOtpRequest",
              },
              example: {
                email: "shrinivasan564@gmail.com",
                otp: "543209",
              },
            },
          },
        },
        responses: {
          200: {
            description: "Email OTP verified successfully",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonSuccessResponse",
                },
              },
            },
          },
          400: {
            description: "Invalid OTP or request",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CommonErrorResponse",
                },
              },
            },
          },
        },
      },
    },
  },

  schemas: {
    RegisterUserRequest: {
      type: "object",
      required: ["name", "gender", "email", "phone", "lat", "lng", "avatar"],
      properties: {
        name: {
          type: "string",
          example: "Shriniwas",
        },
        gender: {
          type: "string",
          example: "m",
        },
        email: {
          type: "string",
          format: "email",
          example: "ssdnri@gmail.com",
        },
        phone: {
          type: "string",
          example: "12245622",
        },
        lat: {
          type: "number",
          example: 13.0827,
        },
        lng: {
          type: "number",
          example: 80.2707,
        },
        avatar: {
          type: "string",
          format: "binary",
        },
      },
    },

    SmsSendOtpRequest: {
      type: "object",
      required: ["phone"],
      properties: {
        phone: {
          type: "string",
          example: "+916381839961",
        },
      },
    },

    SmsVerifyOtpRequest: {
      type: "object",
      required: ["phone", "otp"],
      properties: {
        phone: {
          type: "string",
          example: "+916381839961",
        },
        otp: {
          type: "string",
          example: "283868",
        },
      },
    },

    EmailSendOtpRequest: {
      type: "object",
      required: ["email"],
      properties: {
        email: {
          type: "string",
          format: "email",
          example: "shrinivasan564@gmail.com",
        },
      },
    },

    EmailVerifyOtpRequest: {
      type: "object",
      required: ["email", "otp"],
      properties: {
        email: {
          type: "string",
          format: "email",
          example: "shrinivasan564@gmail.com",
        },
        otp: {
          type: "string",
          example: "543209",
        },
      },
    },

    CommonSuccessResponse: {
      type: "object",
      properties: {
        success: {
          type: "boolean",
          example: true,
        },
        message: {
          type: "string",
          example: "Success",
        },
      },
    },

    CommonErrorResponse: {
      type: "object",
      properties: {
        success: {
          type: "boolean",
          example: false,
        },
        message: {
          type: "string",
          example: "Invalid request",
        },
      },
    },
  },
};

module.exports = authSwagger;