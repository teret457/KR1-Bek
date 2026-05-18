const swaggerJSDoc = require("swagger-jsdoc");

const config = {
	definition: {
		openapi: "3.0.0",
		info: {
			title: "Store API",
			version: "1.0.0",
		},
	},
	apis: ["./server.js"],
};

module.exports = swaggerJSDoc(config);