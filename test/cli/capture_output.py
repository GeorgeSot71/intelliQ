import subprocess

#function to capture the output of the cmd command passed as a string
def capture_output(cmd):
	result = subprocess.run(cmd, text=True, shell=True, stdout=subprocess.PIPE)
	return result.stdout
