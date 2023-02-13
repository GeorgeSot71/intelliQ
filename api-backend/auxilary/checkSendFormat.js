// This function is used to send the correct Response based on format query Parameter
// if format query parameter is json or is is missing, we send data as json object
// else if the format option is csv we send the data as a csv file,
// that is automatically being downloaded

const  {parse}  = require('json2csv');

module.exports = (req, res, status, data) => {
	try {
		const format = req.query.format;
		if (!format || format === 'json') return res.status(status).json(data);
		if (format !== 'csv') return res.status(400).json({ message: 'This format option is not valid,choose between json and csv' });
		
		for (member of Object.values(data)) {
			if (Array.isArray(member)) {
				for (const [key, value] of Object.entries(data)) {
					if (Array.isArray(value)) {
						member.forEach((li) => Object.assign(li, { [key]: value }));
					}
				}

				return res.status(status).attachment('response_data.csv').send(parse(member));
			}
			else
				return res.status(status).attachment('response_data.csv').send(parse(member));
		}
	

		res.status(status).attachment('response_data.csv').send(parse(data));
	} catch (error) {
		console.log(error);
		res.status(500).json({ message: 'Internal server error' });
	}
};