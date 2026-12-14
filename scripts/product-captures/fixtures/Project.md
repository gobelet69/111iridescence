# Coastal survey

Field notes for the spring sampling transect.

| Station | Salinity | Status |
| --- | ---: | --- |
| North jetty | 32.4 | verified |
| Outer bank | 34.1 | pending |

> Take measurements before changing the depth setting.

- [x] Calibrate handheld meter
- [ ] Upload the outer-bank sample

```sh
awk -F, '$3 > 32 { print $1 }' Samples.csv
```
