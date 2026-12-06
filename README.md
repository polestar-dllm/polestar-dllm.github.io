# Polestar research website

[Website](https://polestar-dllm.github.io/) · [Paper](https://arxiv.org/pdf/2607.14107) · [Code](https://github.com/gt-synergy-lab/Polestar)

The Polestar research website, with an interactive method walkthrough, generation comparison, and benchmark explorer.

## Local preview

The site uses static HTML, CSS, JavaScript, and local assets. No package installation is needed.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Asset provenance is recorded in `assets/SOURCES.txt`.

## Agent Chat

Agent Chat and Try Polestar open `/demo/` in a separate tab. The page embeds Gradio and includes an Open chat directly link. For a local preview, start the static site on localhost and forward the Gradio listener from an authorized SSH session:

```sh
ssh -N -L 127.0.0.1:7860:127.0.0.1:7860 srv3
```

Select **Agent Chat** on the local site to embed the forwarded Gradio service. Public pages display an unavailable message until the deployment owner sets the `polestar-chat-url` meta tag in `demo/index.html` to the public HTTPS URL for Gradio. Use a clean URL without credentials, query parameters, or a fragment. The Gradio service requires an approved email and enforces the three-message limit.
