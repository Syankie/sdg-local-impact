# NETWORK.md (Unit 1 analysis)

Live site: https://syankie.github.io/sdg-local-impact/

## 1. The page request

When I opened my site, the browser sent a request for the page.

- Method: GET
- Status code on the first load: 200 (OK)
- Path: /sdg-local-impact/
- Protocol: https

![Page request headers](images/page-request-headers.png)

## 2. The data.json request

My script.js file asks for data.json using fetch().

- Method: GET
- Status code on the first load: 200 (OK)

![data.json request](images/data-json-request.png)

![data.json response headers](images/data-load.png)

## 3. Three response headers

![Page response headers](images/page-response-headers.png)

1. **Content-Type: text/html; charset=utf-8.** This tells the browser that the file is an HTML page and which character set to use to read it.
2. **Cache-Control: max-age=600.** This tells the browser it can keep and reuse the file for 600 seconds (10 minutes) before asking the server again.
3. **Content-Encoding: gzip.** This means the server compressed the file before sending it. That is why index.html shows a smaller size in the Network tab than the file on my computer.

## 4. Second load

On the first load, all four files came back with status 200 and real sizes (the page 2.2 kB, style.css 1.7 kB, script.js 3.6 kB, data.json 1.2 kB). This means the browser downloaded everything.

![First load](images/first-load.png)

On the second load, the page request returned 304 (Not Modified) with a size of only 0.2 kB. The browser asked the server if the page had changed, and the server said no, so it did not send the whole page again. The style.css, script.js and data.json files were loaded from the disk cache, so nothing was downloaded for them. This makes the second visit faster.

![Second load](images/second-load.png)

## 5. Anatomy of my page URL

URL: https://syankie.github.io/sdg-local-impact/

- Scheme: https (the secure protocol)
- Host: syankie.github.io (the server name)
- Path: /sdg-local-impact/ (which page or folder on that server)

## 6. DNS result

Command I ran: nslookup syankie.github.io

```
Server:  UnKnown
Address:  fe80::1

Non-authoritative answer:
Name:    syankie.github.io
Addresses:  2606:50c0:8002::153
          2606:50c0:8000::153
          2606:50c0:8003::153
          2606:50c0:8001::153
          185.199.110.153
          185.199.109.153
          185.199.108.153
          185.199.111.153
```

DNS turns the host name syankie.github.io into an IP address, because computers connect using IP addresses and not names.

## 7. Static or dynamic?

My site is static. GitHub Pages sends the same HTML, CSS, JS and JSON files to every visitor, and no program on the server builds a different page for each person. The only dynamic part happens in the browser, where my JavaScript reads data.json and builds the cards, search, filters and the form.