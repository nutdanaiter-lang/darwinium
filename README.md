# Journey Authoring Documentation
https://docs.darwinium.com/docs/journey-lifecycle-management

# Example Terminal commands
- dwn_journey_checker: Will check for and return details on any errors in your journeys. Useful to run before a commit.
- git status: (and others) Standard git version control commands are supported

# Typical Folder Structure
```
├─ dwn_ignore
  └── ignoredfile.txt
├─ fpjs 
    └── dwn_profiling.js
├─ src
  └── example.feature.yaml
  └── example.rules
  └── example.strategy
├─ dwn_profiling.snippet
├─ example.journey.yaml
├─ journeys.yaml
├─ README.md
```


### Folder Management
- dwn_ignore (folder): Folder for reference and other files that will not be included in the deploy process
- fpjs (folder): Default location for storing JS that can be injected into pages for profiling
- src (folder): Suggested folder for any Darwinium rules, features and strategy files

### Decisioning
- example.feature.yaml: A features file. Contains statistical aggregates that will be computed over previous data
- example.rules: A rules file. Contains binary rules and weights, outputting models signals and scores.
- example.strategy: A stragey file. Same as rules file but run strictly last, with overall outcome (reject, pass)

### Profiling/Snippets
Cmd-shift-p: Darwinium Download Snippet
- dwn_profiling.js: The JS itself, that is injected into pages to perform profiling
- dwn_profiling.snippet: The snippet that enables the option within the journey editor to inject the profiling

### Journeys
- example.journey.yaml: A journey file. Where the step URL triggers, data mappings and workflows (which features, rules, strategies to run where) are all defined. 
- journeys.yaml: file that defines name of all live journeys, and how they are deployed. The journey files MUST be in root of the repo, like in above structure.