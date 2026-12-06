# aws-ecs-ecr-visual

Interactive, offline learning simulator: GitHub -> EC2 -> Docker -> ECR -> ECS/Fargate -> Browser, with CloudWatch logs.

## Run
Open `index.html` in any modern browser. No Node.js, build step or backend needed.

## Use
- Click any diagram component for what/why/internal/external/example/if-missing.
- Pick a module in the sidebar; its animation, simulated terminal and CloudWatch logs play automatically.
- Controls: Start Full Animation, Pause, Resume, Reset, Previous/Next, Replay, Internal/External view, Beginner/Technical text.
- Tabs: Module, Glossary, Troubleshooting (12 errors), Summary.

## Structure
`index.html`, `css/style.css`, `js/modules.js` (all content), `js/animations.js` (SVG + packets), `js/main.js` (UI).

Terminal output is simulated for learning; commands are the real ones. Port 8000 is an example: use your app's real listening port. Prefer an IAM role on EC2 over stored access keys.

## License
MIT
