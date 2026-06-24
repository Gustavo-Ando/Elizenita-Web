#!/bin/bash

#psql -d api -U me < ./outfile >/dev/null

#password="$(echo -n 'password' | sha256sum | cut -d ' ' -f1)"
#token="$(echo -n 'token' | sha256sum | cut -d ' ' -f1)"
#echo -n "INSERT INTO public.usuarios VALUES ('admin', '${password}', '${token}')" | psql -U me -d api >/dev/null

node index.js

