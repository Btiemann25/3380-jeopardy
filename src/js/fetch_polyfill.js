// Polyfill for fetch
if (!window.fetch) {
	window.fetch = function(URL) {
		return new Promise((resolve, reject) => {
			var xhr = new XMLHttpRequest();
		
			// Configs get request
			xhr.open('GET', URL, true);

			// Constructs the polyfilled response object
			xhr.onload = function() {
				var response = {
					ok: xhr.status >= 200 && xhr.status < 300,
					status: xhr.status,
					json: function() {
						return new Promise((resolveJSON, rejectJSON) => {
							try {
								resolveJSON(JSON.parse(xhr.responseText));
							} catch (err) {
								rejectJSON(new SyntaxError('Invalid JSON response: ' + err.message))
							}
						});
					}
				};
				resolve(response);
			}

			// Rejects on network errors
			xhr.onerror = function() {
				reject(new TypeError('Network error: Request failed'));
			}

			// Sends request
			xhr.send();
		});
	}
}