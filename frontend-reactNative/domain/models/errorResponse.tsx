interface ErrorResponse {
  statusCode: number;
  error?: string;
  message: string | string[];
}

const defaulErrorResponse: ErrorResponse = {
  statusCode: 500,
  error: "Internal Server Error",
  message: "Internal Server Error",
};

export { defaulErrorResponse, ErrorResponse };

