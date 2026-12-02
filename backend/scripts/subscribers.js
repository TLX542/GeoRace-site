// Manage the waitlist from the command line.
//   npm run subscribers -- count
//   npm run subscribers -- list
//   npm run subscribers -- csv > subscribers.csv
//   npm run subscribers -- remove someone@example.com
import { listSubscribers, countSubscribers, removeSubscriber, toCsv } from "../db.js";

const [cmd, arg] = process.argv.slice(2);

switch (cmd) {
  case "count":
    console.log(countSubscribers());
    break;
  case "list":
    for (const r of listSubscribers()) console.log(`${r.created_at}  ${r.email}`);
    break;
  case "csv":
    process.stdout.write(toCsv(listSubscribers()));
    break;
  case "remove":
    if (!arg) { console.error("Usage: remove <email>"); process.exit(1); }
    console.log(removeSubscriber(arg.trim().toLowerCase()) ? `Removed ${arg}` : `Not found: ${arg}`);
    break;
  default:
    console.log("Usage: npm run subscribers -- <count|list|csv|remove <email>>");
}
