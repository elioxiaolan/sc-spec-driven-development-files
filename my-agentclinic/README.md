# AgentClinic

## Input from stakeholders

- Mary in engineering wants a reliable site with a popular stack based on TypeScript, giving agents and staff a dashboard for easy access.
- Susan in product has a set of features about agents and their ailments, therapies, and booking appointments.
- Steve in marketing wants an attractive site that works well with a modern browser.

## Getting started

Requires Node.js 22 or later.

```sh
npm install        # install dependencies
npm run dev        # start the server at http://localhost:3000 and restart on changes
npm test           # run the tests
npm run typecheck  # check types in src/ and tests/
npm run validate   # run type checking and tests; must pass before merging
npm run build      # compile src/ to dist/
```

The server creates its database at `data/agentclinic.db` and fills it with sample data. To reset the data, stop the server, delete the `data` folder, and start the server again. The sample appointments are dated from the day the data is created, so reset it to get upcoming ones again.

Set `PORT` to use a different port, for example `PORT=3001 npm run dev`.
