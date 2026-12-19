# Deploy your personal tracker from Azure Portal

## Recommended deployment: hosted GitHub Actions

The previous package accidentally linked the API to its parent project through a `file:..`
dependency. This produced recursive packaging and excessive memory use. The corrected package
removes that dependency and validates the manifest, lockfile, and installed dependency links.
Do not repeat `Deploy.ps1` on the affected laptop. Use the included hosted Linux workflow instead.
This avoids using the laptop's memory for deployment; it does not guarantee a successful cloud deployment.

1. Keep the existing `study-tracker` Static Web App, `rg-study-tracker` resource group,
   Storage account, table, and application settings.
2. In Azure Portal, open Static Web Apps -> study-tracker -> Manage deployment token.
3. In this GitHub repository, open Settings -> Secrets and variables -> Actions -> New repository secret.
   Name it `AZURE_STATIC_WEB_APPS_API_TOKEN` and paste the deployment token as its value.
   Never put the token in a committed file or workflow text.
4. Confirm the Production environment variables below are set in Azure:
   `TRACKER_USERNAME`, `TRACKER_PASSWORD_HASH`, `STORAGE_CONNECTION_STRING`, and `TABLE_NAME`.
5. Open GitHub Actions -> Deploy study tracker -> Run workflow -> select `main`.
6. Wait for the deployment job to succeed, then perform the login/save/refresh checks in Step 7 below.

The workflow regenerates the learning-plan assets, runs source/API checks, installs production
dependencies from inside `api`, checks for recursive links, and deploys `public` plus `api`.
Both build-skip flags are set because the frontend and Node API dependencies are prepared explicitly.
It is manual-only: pushing a commit does not automatically deploy. GitHub Actions usage is separate
from Azure credits; review the included runner allowance for your GitHub account.
Redeploying the app does not delete Table Storage progress.

The remaining portal resource-creation instructions still apply when starting from scratch.
Step 6's CLI instructions are retained as an alternative, not the recommended route for this laptop.

## Cost and resource choices

Use **Azure Static Web Apps: Free** and **one StorageV2 account: Standard, LRS**.
The managed API is included in the Static Web Apps Free plan. Table Storage is billed by stored data,
transactions, and applicable transfer. This single-user app stores only small progress/session records
and does not poll or invoke AI models.

This is designed to use only a small portion of your INR 10,000 monthly credit, not consume the allocation.
The Free web tier has no hosting charge; storage is usage-priced. Verify the portal estimate for your
subscription/region and check actual spend after a few days rather than treating this document as a fixed INR quote.
An optional **INR 500 monthly budget** on this dedicated resource group is a conservative early alert;
budgets notify but do not automatically stop spending. Your subscription's credit eligibility/expiry still applies.

Do not create a paid App Service plan, SQL database, Cosmos DB account, AKS cluster, separate Function App,
Application Insights instance, or AI model deployment for this tracker. None is needed.

## 1. Extract the artifact

The ZIP contains an `azure-study-tracker` folder. Keep its files together.
Do not upload the entire ZIP to a Storage static website: that would not deploy the authenticated database API.

You will create resources in the portal and publish files through the portal's built-in **Cloud Shell**.
Static Web Apps does not provide a general "upload this ZIP" button.

## 2. Create a dedicated resource group

1. Open Azure Portal -> Resource groups -> Create.
2. Select the subscription with your monthly credits.
3. Name the group, for example `rg-study-tracker`.
4. Select an appropriate region. Use the nearest region offered for the managed API when creating the Static Web App;
   not every Azure region is available for Static Web Apps. Static frontend delivery is global.

## 3. Create the database

1. Create a **Storage account** in that group.
2. Choose a globally unique lowercase account name, such as a variation of `mystudytracker`.
3. Select general-purpose **StorageV2**, **Standard** performance, and **LRS** redundancy.
4. Keep secure transfer required and TLS 1.2 or newer. Disable anonymous blob access.
5. Do not enable hierarchical namespace, SFTP, premium storage, or extra paid features.
6. This low-cost managed-API setup needs the Table endpoint reachable over HTTPS. Leave public network access enabled;
   access is authenticated using the server-side connection string. Do not add a storage firewall/private endpoint
   unless you also redesign the managed API's connectivity.
7. After creation, open Data storage -> **Tables** (or Storage browser -> Tables) and create **`StudyTracker`**.
8. Open Security + networking -> **Access keys**, reveal key1's **connection string**, and copy it for Step 5.
   Use the full connection string, not just the key. Keep it out of source files and browser JavaScript.

This is Azure Storage Tables, not Cosmos DB for Table.
If your organization forbids shared-key authentication, this exact Free-plan recipe needs adaptation;
do not bypass that policy. The storage account must permit shared-key access for this implementation.

## 4. Create the web app

1. Search for **Static Web Apps** -> Create.
2. Use the same subscription and resource group.
3. Enter an app name such as `study-tracker`.
4. Select the **Free** hosting plan.
5. Select **Other** for deployment source. No GitHub repository is required.
6. Choose the closest available managed-API region and create the resource.
7. Note its resource name and generated `https://...azurestaticapps.net` URL.

Do not configure Microsoft/Entra sign-in: this package uses your chosen username/password.

## 5. Choose your login and configure the app

Open Portal **Cloud Shell**, select **PowerShell**, and use Upload/Download -> Upload to upload the ZIP.
Cloud Shell may offer an ephemeral session; if it requires a backing file share in your environment,
that share is a separate small storage charge. A local PowerShell terminal is an alternative.

Extract and enter the package:

```powershell
Expand-Archive -LiteralPath .\azure-study-tracker.zip -DestinationPath .\study-tracker-upload
Set-Location .\study-tracker-upload\azure-study-tracker
node --version
```

Node.js 22 is recommended. Azure Cloud Shell normally includes Node/npm and Azure CLI;
if they are unavailable, use local Node.js 22 + Azure CLI and run `az login` locally first.
The deployed API is explicitly configured for Node.js 22 regardless of the shell.

Generate the password hash; the script hides your password input:

```powershell
.\Configure-Credentials.ps1
```

Choose a unique username and a strong password of 12-128 characters. Store the actual password in your password manager.
The script prints **only the username and salted password hash**, not the password.
It does not create a credentials file. Do not use local test credentials in Azure.

Open the Static Web App in the portal -> **Environment variables** (sometimes labeled Configuration).
Set these for **Production**, then Save/Apply:

| Name | Value |
|---|---|
| `TRACKER_USERNAME` | The username you chose |
| `TRACKER_PASSWORD_HASH` | The entire `pbkdf2-sha256$600000$...` value printed by the script |
| `STORAGE_CONNECTION_STRING` | Storage account key1 connection string |
| `TABLE_NAME` | `StudyTracker` |

Paste the values exactly, without surrounding quotation marks. Dollar signs in the hash are literal;
using the portal avoids shell expansion. Environment variables remain server-side.
The app refuses access if credentials or database configuration are missing.
Depending on the portal flow, API environment-variable controls might appear only after the first deployment;
if so, deploy next and return to finish this step before using the app.

## 6. Deploy from Cloud Shell

From the extracted project folder:

```powershell
.\Deploy.ps1 `
  -SubscriptionId 'YOUR-SUBSCRIPTION-ID' `
  -ResourceGroup 'rg-study-tracker' `
  -AppName 'study-tracker'
```

The script:

1. Selects the named subscription and checks that the existing Static Web App uses the Free plan.
2. Installs only the API's production dependencies from its lockfile.
3. Gets the deployment token using your current Azure CLI login without printing it.
4. Publishes the built `public` folder and `api` folder to the **production** environment using the pinned SWA CLI.
5. Clears its temporary token environment variable and prints the site URL.

Your Azure account needs permission to read the app's deployment token. No cloud resources are created by this script.
Do not run the root `npm install` just to deploy; it installs local development tools you do not need in Cloud Shell.
The ZIP already contains the built frontend and plan data.

## 7. Verify the deployed application

1. Open the generated HTTPS URL. You should see all 180 days and the mock-interview tab.
2. Before login, progress controls are disabled and `/api/progress` returns 401.
3. Log in with your chosen username/password, choose a start date, and save it.
4. Check one task, add a note and save it, then refresh. Both must remain saved.
5. Log in on a second browser/device and verify the saved progress.
6. In Mock interviews, save a score and note and mark a question practiced. Refresh to verify.
7. Use Export progress to download your JSON backup.
8. Sign out and confirm private progress is no longer accessible.
9. In Storage browser -> Tables -> StudyTracker, inspect the `owner` partition for progress records.
   The `auth` partition holds the login-attempt counter and hashed session-token records.

The generic learning plan is public. Your notes, scores, and progress are behind the login.
The app has one account and no registration endpoint.

## 8. Password changes, login limits, and updates

- Change password: rerun `Configure-Credentials.ps1` and replace `TRACKER_PASSWORD_HASH` in portal environment variables.
  Existing sessions become invalid. Progress remains stored under the same single-owner partition.
- Login limit: at most five attempts per 15-minute window across the entire app, including successful attempts.
  Wait for the window to expire after a 429 response. Existing sessions continue working.
- Sessions expire after 12 hours. Logout deletes the server-side session record.
- On every successful login, expired session records are cleaned up.
- Two devices editing the same day/question can conflict. Copy unsaved notes, reload, and apply the intended change.
  The app never silently replaces a newer record.
- Update application code: run the same deployment script. Database rows are not erased.
- Update learning content: rebuild locally using README.md first; do not renumber day/question IDs unless intentionally changing their meaning.

## Troubleshooting

| Symptom | Check |
|---|---|
| Initial Azure placeholder page | Deployment finished, correct app selected, and `--env production` was used |
| API returns HTML / 404 | The `api` folder was included, the runtime is Node.js 22, and deployment succeeded |
| Setup-required message | All four environment variables are saved in Production; the password hash is complete |
| Login 401 | Exact username/password; username is trimmed, password is not |
| Login 429 | Wait 15 minutes; the database-backed limit is shared across browsers |
| Database 503 | Storage connection string, shared-key policy, table name, public network access, and recent key rotation |
| Table not found | Create `StudyTracker` under Storage Tables, not a Blob container |
| Login succeeds but session does not persist | Use the real HTTPS site; cookies are Secure/HttpOnly and require cookies to be allowed |
| Conflict on save | Another device changed the record. Copy notes, reload, then make the intended edit |
| Script execution restricted locally | Use Portal Cloud Shell PowerShell or follow your organization's approved script policy |
| Region/quota unavailable | Choose an offered Static Web Apps region; do not silently upgrade to a paid plan |

The Free tier has service limits and no production SLA. It is suitable for this personal tracker,
not a substitute for a resilient enterprise service. Check current quotas before sharing it widely.
This design deliberately avoids enterprise SSO and its setup because you requested username/password.

## Budget monitoring and cleanup

Check Cost Management for the dedicated resource group after deployment and again after a few days.
Set a budget alert in your billing currency if supported. Credits and budget alerts are not a guaranteed spending cap.
Keep periodic JSON exports of your progress.

When retiring the app, export progress first. Delete only the dedicated Static Web App and Storage account
you created for it (or their dedicated resource group after inspecting its contents). Deleting storage erases progress.

## Official references

- [Static Web Apps plans: Free hosting, managed APIs](https://learn.microsoft.com/azure/static-web-apps/plans)
- [Static Web Apps quotas](https://learn.microsoft.com/azure/static-web-apps/quotas)
- [Configuration and Node.js 22 runtime](https://learn.microsoft.com/azure/static-web-apps/configuration)
- [SWA CLI reference and deployment](https://learn.microsoft.com/azure/static-web-apps/static-web-apps-cli)
- [Azure Storage Tables pricing](https://azure.microsoft.com/pricing/details/storage/tables/)
- [Azure Data Tables JavaScript SDK](https://learn.microsoft.com/javascript/api/overview/azure/data-tables-readme)
