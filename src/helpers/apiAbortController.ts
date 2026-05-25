const abortControllers: AbortController[] = [];

export const registerAbortController = (controller: AbortController) => {
	abortControllers.push(controller);
};

export const abortAllPendingApiRequests = () => {
	abortControllers.forEach((controller: AbortController) =>
		controller.abort(),
	);
	abortControllers.length = 0; // reset array
};
