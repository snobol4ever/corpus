# binder/Dockerfile: the "try SCRIP" folder. The builder of mybinder.org, repo2docker, finds this file, builds the
# repository with it and starts Jupyter in the result. The image it starts FROM holds an installed SCRIP, JupyterLab,
# every SCRIP kernel entry and the Lab's language-server spec, and runs as uid 1000. This file adds the demo set
# (demos/notebooks: a folder a demo, its notebook, its answer, its input and the data it reads) and nothing else of the
# repository (binder/Dockerfile.dockerignore keeps the rest, about 2.6 GB, out of the build's context). The FROM names a
# pinned tag, never latest.
FROM ghcr.io/snobol4ever/scrip-binder:ec0e8c8481-O2
# NB_USER, NB_UID and HOME come from the image's own ENV (jovyan, 1000): the build-args the builder passes are not
# redeclared here, so they never replace them.
COPY --chown=${NB_UID}:${NB_UID} demos/notebooks/ ${HOME}/demos/
# ONE FOLDER, NOTEBOOKS ONLY (Lon 2026-11-23: "demos are demos."; "Do not put MD files in the image."): the user sees ~/demos, the start page at its top and one folder a demo.
USER ${NB_USER}
WORKDIR ${HOME}
