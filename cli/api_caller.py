import requests
from os import path

certificate =  path.dirname(__file__)+"/../cert/Soft-Eng22-20.crt"

def api_request(method, endpoint, to_send = None):
	try:
		response = requests.request(method, endpoint, files = to_send, verify = certificate)
	except requests.exceptions.HTTPError as e:
		print("HTTP Error from API"+str(e))
		exit()
	except requests.exceptions.ConnectionError as e:
		print("Could not establish a connection to the API\n"+str(e))
		exit()
	return response

#debug function to print a new request before sendind it out
def get_raw_request(request):
    request = request.prepare() if isinstance(request, requests.Request) else request
    headers = '\r\n'.join(f'{k}: {v}' for k, v in request.headers.items())
    body = '' if request.body is None else request.body.decode() if isinstance(request.body, bytes) else request.body
    return f'{request.method} {request.path_url} HTTP/1.1\r\n{headers}\r\n\r\n{body}'
